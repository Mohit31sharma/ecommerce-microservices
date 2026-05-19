const express = require('express');
const app = express();
app.use(express.json());

let orders = [];
let orderIdCounter = 1;

const VALID_PRODUCT_IDS = [1, 2, 3, 4, 5];

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', service: 'order-service' });
});

app.get('/orders', (req, res) => {
  res.json({ orders, count: orders.length });
});

app.get('/orders/:id', (req, res) => {
  const order = orders.find(o => o.id === parseInt(req.params.id));
  if (!order) return res.status(404).json({ error: 'Order not found' });
  res.json(order);
});

app.post('/orders', (req, res) => {
  const { customer_name, product_id, quantity } = req.body;

  if (!customer_name || !product_id || !quantity) {
    return res.status(400).json({ error: 'customer_name, product_id, and quantity are required' });
  }

  if (!VALID_PRODUCT_IDS.includes(product_id)) {
    return res.status(404).json({ error: `Product ${product_id} not found` });
  }

  if (quantity <= 0) {
    return res.status(400).json({ error: 'Quantity must be greater than 0' });
  }

  const order = {
    id: orderIdCounter++,
    customer_name,
    product_id,
    quantity,
    status: 'pending',
    created_at: new Date().toISOString(),
  };

  orders.push(order);
  res.status(201).json(order);
});

app.patch('/orders/:id/status', (req, res) => {
  const order = orders.find(o => o.id === parseInt(req.params.id));
  if (!order) return res.status(404).json({ error: 'Order not found' });

  const { status } = req.body;
  const validStatuses = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: `Invalid status. Must be one of: ${validStatuses.join(', ')}` });
  }

  order.status = status;
  order.updated_at = new Date().toISOString();
  res.json(order);
});

const PORT = process.env.PORT || 5002;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Order service running on port ${PORT}`);
});

module.exports = app;