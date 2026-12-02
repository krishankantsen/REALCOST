import 'reflect-metadata';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { CatalogController } from './catalog';
import { defaults, catalog } from '@realcost/calculation-engine';
test('catalog, deterministic forecast and validation over HTTP', async () => { const mod = await Test.createTestingModule({ controllers: [CatalogController] }).compile(); const app = mod.createNestApplication(); await app.init(); try {
    const server = app.getHttpServer();
    const products = await request(server).get('/v1/products?q=iPhone').expect(200);
    assert.ok(products.body.length > 0);
    assert.ok(products.body.every((p: {
        source: string;
    }) => p.source === 'demo'));
    const a = defaults(catalog[0]);
    const f = await request(server).post('/v1/forecasts').send(a).expect(201);
    assert.equal(f.body.monthly, 150000);
    await request(server).post('/v1/forecasts').send({ ...a, months: 0 }).expect(400);
    await request(server).post('/v1/comparisons').send({ left: a, right: { ...a, months: 12 } }).expect(400);
    await request(server).get('/v1/products/missing').expect(404);
}
finally {
    await app.close();
} });
