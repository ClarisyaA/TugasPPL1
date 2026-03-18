const express = require('express');
const app = express();

app.use(express.json());

let items = [
  { id: 1, name: 'Laptop', quantity: 10, price: 15000000, category: 'Electronics' },
  { id: 2, name: 'Mouse', quantity: 50, price: 250000, category: 'Electronics' },
];
let nextId = 3;

const successResponse = (res, data, message = 'Success', statusCode = 200) => {
  return res.status(statusCode).json({ success: true, message, data });
};

const errorResponse = (res, message = 'Error', statusCode = 400) => {
  return res.status(statusCode).json({ success: false, message, data: null });
};

app.get('/api/items', (req, res) => {
  successResponse(res, items, 'Items retrieved successfully');
});

app.get('/api/items/:id', (req, res) => {
  const item = items.find(i => i.id === parseInt(req.params.id));
  if (!item) return errorResponse(res, 'Item not found', 404);
  successResponse(res, item, 'Item retrieved successfully');
});

app.post('/api/items', (req, res) => {
  const { name, quantity, price, category } = req.body;
  if (!name || quantity === undefined || !price || !category) {
    return errorResponse(res, 'name, quantity, price, category are required', 400);
  }
  const newItem = { id: nextId++, name, quantity, price, category };
  items.push(newItem);
  successResponse(res, newItem, 'Item created successfully', 201);
});

app.put('/api/items/:id', (req, res) => {
  const index = items.findIndex(i => i.id === parseInt(req.params.id));
  if (index === -1) return errorResponse(res, 'Item not found', 404);
  const { name, quantity, price, category } = req.body;
  items[index] = { ...items[index], name, quantity, price, category };
  successResponse(res, items[index], 'Item updated successfully');
});

app.delete('/api/items/:id', (req, res) => {
  const index = items.findIndex(i => i.id === parseInt(req.params.id));
  if (index === -1) return errorResponse(res, 'Item not found', 404);
  items.splice(index, 1);
  successResponse(res, null, 'Item deleted successfully');
});

app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

module.exports = { app, getItems: () => items, resetItems: (newItems) => { items = newItems; nextId = newItems.length + 1; } };