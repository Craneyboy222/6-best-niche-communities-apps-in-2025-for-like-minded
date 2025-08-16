import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import { body, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { Order, OrderStatus } from '../types/orderTypes';
import { authenticateToken } from '../middleware/authMiddleware';

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT)
});

// Order Service
export class OrderService {
  public static async createOrder(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      // Validate request
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      const { userId, items, totalAmount } = req.body;
      const order: Order = {
        userId,
        items,
        totalAmount,
        status: OrderStatus.Pending,
        createdAt: new Date()
      };

      const client = await pool.connect();
      try {
        await client.query('BEGIN');
        const insertOrderText = 'INSERT INTO Orders(userId, items, totalAmount, status, createdAt) VALUES($1, $2, $3, $4, $5) RETURNING id';
        const orderResult = await client.query(insertOrderText, [order.userId, JSON.stringify(order.items), order.totalAmount, order.status, order.createdAt]);
        await client.query('COMMIT');

        res.status(201).json({ orderId: orderResult.rows[0].id, message: 'Order created successfully' });
      } catch (error) {
        await client.query('ROLLBACK');
        console.error('Error creating order:', error);
        res.status(500).json({ error: 'Internal Server Error' });
      } finally {
        client.release();
      }
    } catch (error) {
      console.error('Unexpected error:', error);
      res.status(500).json({ error: 'Unexpected error' });
    }
  }

  public static async getOrderById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orderId: number = Number(req.params.id);
      const client = await pool.connect();
      try {
        const orderResult = await client.query('SELECT * FROM Orders WHERE id = $1', [orderId]);
        if (orderResult.rows.length === 0) {
          res.status(404).json({ message: 'Order not found' });
          return;
        }
        res.status(200).json(orderResult.rows[0]);
      } catch (error) {
        console.error('Error retrieving order:', error);
        res.status(500).json({ error: 'Internal Server Error' });
      } finally {
        client.release();
      }
    } catch (error) {
      console.error('Unexpected error:', error);
      res.status(500).json({ error: 'Unexpected error' });
    }
  }

  public static async updateOrderStatus(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      // Validate request
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      const orderId: number = Number(req.params.id);
      const { status } = req.body;

      const client = await pool.connect();
      try {
        const updateOrderText = 'UPDATE Orders SET status = $1 WHERE id = $2 RETURNING *';
        const updateResult = await client.query(updateOrderText, [status, orderId]);

        if (updateResult.rows.length === 0) {
          res.status(404).json({ message: 'Order not found' });
          return;
        }

        res.status(200).json({ message: 'Order status updated successfully', order: updateResult.rows[0] });
      } catch (error) {
        console.error('Error updating order status:', error);
        res.status(500).json({ error: 'Internal Server Error' });
      } finally {
        client.release();
      }
    } catch (error) {
      console.error('Unexpected error:', error);
      res.status(500).json({ error: 'Unexpected error' });
    }
  }
}

// Request validation
export const validateOrder = [
  body('userId').isNumeric(),
  body('items').isArray(),
  body('totalAmount').isFloat(),
  body('status').optional().isIn(Object.values(OrderStatus))
];

// Example usage in an Express app
// app.post('/orders', authenticateToken, validateOrder, OrderService.createOrder);
// app.get('/orders/:id', authenticateToken, OrderService.getOrderById);
// app.patch('/orders/:id/status', authenticateToken, validateOrder, OrderService.updateOrderStatus);