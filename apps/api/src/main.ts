import 'reflect-metadata';
import 'dotenv/config';
import { Module } from '@nestjs/common';
import { NestFactory, APP_GUARD } from '@nestjs/core';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { CatalogController } from './catalog';
import { PersistenceController, Db } from './persistence';
@Module({ imports: [ThrottlerModule.forRoot([{ ttl: 60000, limit: 100 }])], controllers: [CatalogController, PersistenceController], providers: [Db, { provide: APP_GUARD, useClass: ThrottlerGuard }] })
class AppModule {
}
async function main() { const app = await NestFactory.create(AppModule, { bodyParser: true }); app.enableShutdownHooks(); const origins = process.env.CORS_ORIGINS?.split(',').map(s => s.trim()).filter(Boolean) ?? []; if (origins.length)
    app.enableCors({ origin: origins }); if (process.env.NODE_ENV !== 'production')
    SwaggerModule.setup('docs', app, SwaggerModule.createDocument(app, new DocumentBuilder().setTitle('REALCOST API').setVersion('1.0').addBearerAuth().build())); await app.listen(Number(process.env.PORT ?? 3001), '0.0.0.0'); }
void main().catch(e => { console.error('API startup failed', e); process.exitCode = 1; });
