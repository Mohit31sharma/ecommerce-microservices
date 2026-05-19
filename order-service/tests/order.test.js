const request = require('supertest');
const app = require('../src/index');

describe('Order Service', () => {
  test('GET /health returns healthy', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('healthy');
  });

  test('GET /orders returns empty list initially', async () => {
    const res = await request(app).get('/orders');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body.orders)).toBe(true);
  });

  test('POST /orders creates a new order', async () => {
    const res = await request(app).post('/orders').send({
      customer_name: 'John Doe',
      product_id: 1,
      quantity: 2,
    });
    expect(res.statusCode).toBe(201);
    expect(res.body.customer_name).toBe('John Doe');
    expect(res.body.status).toBe('pending');
  });

  test('POST /orders fails with missing fields', async () => {
    const res = await request(app).post('/orders').send({ customer_name: 'Jane' });
    expect(res.statusCode).toBe(400);
  });

  test('POST /orders fails with invalid product', async () => {
    const res = await request(app).post('/orders').send({
      customer_name: 'Jane',
      product_id: 999,
      quantity: 1,
    });
    expect(res.statusCode).toBe(404);
  });

  test('PATCH /orders/:id/status updates status', async () => {
    const create = await request(app).post('/orders').send({
      customer_name: 'Alice',
      product_id: 2,
      quantity: 1,
    });
    const id = create.body.id;

    const res = await request(app).patch(`/orders/${id}/status`).send({ status: 'confirmed' });
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('confirmed');
  });
});