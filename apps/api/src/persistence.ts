import { Injectable, OnModuleDestroy, Controller, Get, Post, Patch, Delete, Body, Param, Headers, UnauthorizedException, NotFoundException, BadRequestException, Inject } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { PrismaClient } from '@prisma/client';
import { randomBytes, createHash } from 'node:crypto';
import { z } from 'zod';
import { forecast, VERSION } from '@realcost/calculation-engine';
import { assumptions, parse } from './catalog';
@Injectable()
export class Db extends PrismaClient implements OnModuleDestroy {
    async onModuleDestroy() { await this.$disconnect(); }
}
const hash = (token: string) => createHash('sha256').update(token).digest('hex');
const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(v => !Number.isNaN(Date.parse(v)) && new Date(v).toISOString().slice(0, 10) === v, 'Invalid calendar date.');
const money = z.number().int().min(0).max(2000000000);
const device = z.object({ name: z.string().trim().min(1).max(100), purchaseDate: day, purchasePaise: money, warrantyEnd: day.nullable().optional() }).strict();
const expense = z.object({ label: z.string().trim().min(1).max(100), amountPaise: money.positive(), incurredAt: day }).strict();
function checkDates(purchase: string, warranty?: string | null) { if (purchase > new Date().toISOString().slice(0, 10) || warranty && warranty < purchase)
    throw new BadRequestException('Invalid purchase or warranty date.'); }
@ApiTags('guest persistence')
@ApiBearerAuth()
@Controller('v1')
export class PersistenceController {
    constructor(
    @Inject(Db)
    private readonly db: Db) { }
    private async guest(header: string | undefined) { if (typeof header !== 'string' || !/^Bearer [a-f0-9]{64}$/.test(header))
        throw new UnauthorizedException(); const g = await this.db.guest.findUnique({ where: { tokenHash: hash(header.slice(7)) } }); if (!g || g.expiresAt <= new Date())
        throw new UnauthorizedException(); return g.id; }
    @Post('guest')
    async createGuest() { const token = randomBytes(32).toString('hex'); const expiresAt = new Date(Date.now() + 30 * 86400000); await this.db.guest.create({ data: { tokenHash: hash(token), expiresAt } }); return { token, expiresAt }; }
    @Delete('guest')
    async deleteGuest(
    @Headers('authorization')
    auth: string) { const id = await this.guest(auth); await this.db.guest.delete({ where: { id } }); return { deleted: true }; }
    @Get('gear')
    async list(
    @Headers('authorization')
    auth: string) { return this.db.ownedDevice.findMany({ where: { guestId: await this.guest(auth) }, include: { expenses: true }, orderBy: { createdAt: 'desc' }, take: 100 }); }
    @Post('gear')
    async add(
    @Headers('authorization')
    auth: string, 
    @Body()
    body: unknown) { const guestId = await this.guest(auth), v = parse(device, body); checkDates(v.purchaseDate, v.warrantyEnd); return this.db.ownedDevice.create({ data: { guestId, name: v.name, purchaseDate: new Date(v.purchaseDate), purchasePaise: v.purchasePaise, warrantyEnd: v.warrantyEnd ? new Date(v.warrantyEnd) : null } }); }
    private async owned(id: string, guestId: string) { const d = await this.db.ownedDevice.findFirst({ where: { id, guestId } }); if (!d)
        throw new NotFoundException(); return d; }
    @Patch('gear/:id')
    async edit(
    @Headers('authorization')
    auth: string, 
    @Param('id')
    id: string, 
    @Body()
    body: unknown) { const guestId = await this.guest(auth); await this.owned(id, guestId); const v = parse(device, body); checkDates(v.purchaseDate, v.warrantyEnd); const result = await this.db.ownedDevice.updateMany({ where: { id, guestId }, data: { name: v.name, purchaseDate: new Date(v.purchaseDate), purchasePaise: v.purchasePaise, warrantyEnd: v.warrantyEnd ? new Date(v.warrantyEnd) : null } }); if (!result.count)
        throw new NotFoundException(); return { updated: true }; }
    @Delete('gear/:id')
    async remove(
    @Headers('authorization')
    auth: string, 
    @Param('id')
    id: string) { const result = await this.db.ownedDevice.deleteMany({ where: { id, guestId: await this.guest(auth) } }); if (!result.count)
        throw new NotFoundException(); return { deleted: true }; }
    @Post('gear/:id/expenses')
    async addExpense(
    @Headers('authorization')
    auth: string, 
    @Param('id')
    id: string, 
    @Body()
    body: unknown) { const guestId = await this.guest(auth); await this.owned(id, guestId); const v = parse(expense, body); return this.db.ownershipExpense.create({ data: { deviceId: id, label: v.label, amountPaise: v.amountPaise, incurredAt: new Date(v.incurredAt) } }); }
    @Delete('gear/:id/expenses/:expenseId')
    async removeExpense(
    @Headers('authorization')
    auth: string, 
    @Param('id')
    id: string, 
    @Param('expenseId')
    expenseId: string) { const guestId = await this.guest(auth); const result = await this.db.ownershipExpense.deleteMany({ where: { id: expenseId, deviceId: id, device: { guestId } } }); if (!result.count)
        throw new NotFoundException(); return { deleted: true }; }
    @Post('reports')
    async report(
    @Headers('authorization')
    auth: string, 
    @Body()
    body: unknown) { const guestId = await this.guest(auth), v = parse(z.object({ title: z.string().trim().min(1).max(100), assumptions }).strict(), body); return this.db.savedReport.create({ data: { guestId, title: v.title, assumptions: v.assumptions, method: VERSION } }); }
    @Get('reports/:id')
    async getReport(
    @Headers('authorization')
    auth: string, 
    @Param('id')
    id: string) { const guestId = await this.guest(auth); const r = await this.db.savedReport.findFirst({ where: { id, guestId } }); if (!r)
        throw new NotFoundException(); return { ...r, result: forecast(parse(assumptions, r.assumptions)) }; }
}
