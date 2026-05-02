import request from 'supertest';
import { app, pool } from '../src/app';

describe('Orders API Integration Tests', () => {
    beforeEach(async () => {
        await pool.query('DELETE FROM orders');
    });

    afterAll(async () => {
        await pool.end();
    });

    test('POST /orders - should create a new order', async () => {
        const orderData = { userId: 1, items: [{id: 'p1', qty: 1}], total: 1000 };
        const res = await request(app).post('/orders').send(orderData);
        
        expect(res.statusCode).toBe(201);
        expect(res.body).toHaveProperty('id');
        expect(res.body.total).toBe('1000');
    });

    test('POST /orders - should fail with empty items', async () => {
        const res = await request(app).post('/orders').send({ userId: 1, items: [], total: 0 });
        expect(res.statusCode).toBe(400);
    });

    test('GET /orders - should return list of orders', async () => {
        await pool.query("INSERT INTO orders (user_id, items, total, status) VALUES (1, '[]', 500, 'pending')");
        const res = await request(app).get('/orders');
        expect(res.statusCode).toBe(200);
        expect(res.body.length).toBe(1);
    });
});
