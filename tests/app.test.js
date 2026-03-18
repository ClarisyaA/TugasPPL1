const request = require('supertest');
const { app, resetItems } = require('../src/app');

beforeEach(() => {
  resetItems([
    { id: 1, name: 'Laptop', quantity: 10, price: 15000000, category: 'Electronics' },
    { id: 2, name: 'Mouse', quantity: 50, price: 250000, category: 'Electronics' },
  ]);
});

describe('GET /api/items', () => {
  it('should return all items', async () => {
    const res = await request(app).get('/api/items');
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data).toHaveLength(2);
  });
});

describe('GET /api/items/:id', () => {
  it('should return item by id', async () => {
    const res = await request(app).get('/api/items/1');
    expect(res.statusCode).toBe(200);
    expect(res.body.data.name).toBe('Laptop');
  });

  it('should return 404 if item not found', async () => {
    const res = await request(app).get('/api/items/999');
    expect(res.statusCode).toBe(404);
    expect(res.body.success).toBe(false);
  });
});

describe('POST /api/items', () => {
  it('should create a new item', async () => {
    const res = await request(app).post('/api/items').send({
      name: 'Keyboard',
      quantity: 20,
      price: 500000,
      category: 'Electronics',
    });
    expect(res.statusCode).toBe(201);
    expect(res.body.data.name).toBe('Keyboard');
  });

  it('should return 400 if required fields missing', async () => {
    const res = await request(app).post('/api/items').send({ name: 'Incomplete' });
    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });
});

describe('PUT /api/items/:id', () => {
  it('should update an existing item', async () => {
    const res = await request(app).put('/api/items/1').send({
      name: 'Laptop Pro',
      quantity: 5,
      price: 20000000,
      category: 'Electronics',
    });
    expect(res.statusCode).toBe(200);
    expect(res.body.data.name).toBe('Laptop Pro');
  });
});

describe('DELETE /api/items/:id', () => {
  it('should delete an item', async () => {
    const res = await request(app).delete('/api/items/1');
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  it('should return 404 if item not found', async () => {
    const res = await request(app).delete('/api/items/999');
    expect(res.statusCode).toBe(404);
  });
});

describe('GET /health', () => {
  it('should return health status', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('OK');
  });
});