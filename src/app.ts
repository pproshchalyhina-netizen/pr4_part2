import express from 'express';
import { Pool } from 'pg';

const app = express();
app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

// GET /orders
app.get('/orders', async (req, res) => {
  const result = await pool.query('SELECT * FROM orders');
  res.json(result.rows);
});

// POST /orders
app.post('/orders', async (req, res) => {
  const { userId, items, total } = req.body;
  if (!items || items.length === 0) return res.status(400).json({ error: 'Cart is empty' });
  
  const result = await pool.query(
    'INSERT INTO orders (user_id, items, total, status) VALUES ($1, $2, $3, $4) RETURNING *',
    [userId, JSON.stringify(items), total, 'pending']
  );
  res.status(201).json(result.rows[0]);
});

// TDD Function: calculateOrderTax (VAT 20%)
// This was developed following RED-GREEN-REFACTOR
export const calculateOrderTax = (amount: number): number => {
    if (amount < 0) throw new Error('Amount cannot be negative');
    return Math.round(amount * 0.2 * 100) / 100;
};

export { app, pool };
