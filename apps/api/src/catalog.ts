import { Controller, Get, Post, Body, Query, Param, NotFoundException, BadRequestException } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { z } from 'zod';
import { catalog, forecast, compare } from '@realcost/calculation-engine';
export function parse<T>(schema: z.ZodType<T>, input: unknown): T { const result = schema.safeParse(input); if (!result.success)
    throw new BadRequestException({ message: 'Invalid request', issues: result.error.issues.map(({ path, message }) => ({ path, message })) }); return result.data; }
const money = z.number().int().min(0).max(10000000000);
export const assumptions = z.object({ purchase: money, accessories: money, maintenance: money, financing: money, resale: money, months: z.number().int().min(1).max(120), condition: z.enum(['New', 'Refurbished', 'Used']) }).strict();
export interface CatalogAdapter {
    search(query: string): Promise<typeof catalog>;
    get(id: string): Promise<(typeof catalog)[number] | undefined>;
}
/** No merchant or buyback feeds are configured. All values are explicitly demo data. */
export const demoCatalog: CatalogAdapter = { async search(query) { return catalog.filter(p => `${p.brand} ${p.name} ${p.storage}`.toLowerCase().includes(query.toLowerCase())); }, async get(id) { return catalog.find(p => p.id === id); } };
@ApiTags('catalog & forecasts')
@Controller('v1')
export class CatalogController {
    @Get('health')
    health() { return { status: 'ok', dataSource: 'demo' }; }
    @Get('products')
    async products(
    @Query('q')
    q: unknown = '', 
    @Query('limit')
    limit: unknown = '50', 
    @Query('offset')
    offset: unknown = '0') { const query = parse(z.string().max(100), q); const n = parse(z.coerce.number().int().min(1).max(50), limit); const skip = parse(z.coerce.number().int().min(0).max(10000), offset); return (await demoCatalog.search(query)).slice(skip, skip + n); }
    @Get('products/:id')
    async product(
    @Param('id')
    id: string) { const p = await demoCatalog.get(id); if (!p)
        throw new NotFoundException(); return p; }
    @Post('forecasts')
    estimate(
    @Body()
    body: unknown) { return forecast(parse(assumptions, body)); }
    @Post('comparisons')
    comparison(
    @Body()
    body: unknown) { const { left, right } = parse(z.object({ left: assumptions, right: assumptions }).strict(), body); if (left.months !== right.months)
        throw new BadRequestException('Compare the same duration.'); return compare(left, right); }
}
