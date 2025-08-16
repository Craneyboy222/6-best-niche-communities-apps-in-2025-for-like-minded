import express from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticateUser, authorizeRole } from '../middlewares/auth';
import { createOrder, getOrder, updateOrderStatus, deleteOrder } from '../controllers/ordersController';
import { OrderStatus, UserRole } from '../types';

const router = express.Router();

// Order validation middleware
const validateOrderRequest = [
  body('productId').isInt().withMessage('Product ID must be an integer'),
  body('quantity').isInt({ gt: 0 }).withMessage('Quantity must be a positive integer'),
  body('status').isIn(Object.values(OrderStatus)).withMessage('Invalid order status'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

// Create a new order
router.post('/', authenticateUser, validateOrderRequest, async (req, res) => {
  try {
    const order = await createOrder(req.user.id, req.body);
    res.status(201).json(order);
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get an order by ID
router.get('/:orderId', authenticateUser, param('orderId').isInt(), async (req, res) => {
  try {
    const order = await getOrder(req.user.id, parseInt(req.params.orderId, 10));
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    console.error('Error fetching order:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update order status
router.patch('/:orderId/status', [
  authenticateUser,
  authorizeRole(UserRole.Admin),
  param('orderId').isInt(),
  body('status').isIn(Object.values(OrderStatus)),
], async (req, res) => {
  try {
    const updatedOrder = await updateOrderStatus(parseInt(req.params.orderId, 10), req.body.status);
    if (!updatedOrder) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(updatedOrder);
  } catch (error) {
    console.error('Error updating order status:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete an order
router.delete('/:orderId', [
  authenticateUser,
  authorizeRole(UserRole.Admin),
  param('orderId').isInt(),
], async (req, res) => {
  try {
    const success = await deleteOrder(parseInt(req.params.orderId, 10));
    if (!success) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting order:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;