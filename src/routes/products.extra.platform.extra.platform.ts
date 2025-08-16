import express from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticate, authorize } from '../middleware/auth';
import { createProduct, getProduct, updateProduct, deleteProduct } from '../controllers/productController';
import { logError } from '../middleware/logging';

const router = express.Router();

// Middleware for error handling
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

/**
 * @route POST /api/products
 * @desc Create a new product
 * @access Private (Admin only)
 */
router.post(
  '/',
  authenticate,
  authorize('admin'),
  body('name').isString().withMessage('Name must be a string'),
  body('description').isString().withMessage('Description must be a string'),
  body('price').isFloat({ gt: 0 }).withMessage('Price must be a positive number'),
  handleValidationErrors,
  async (req, res) => {
    try {
      const product = await createProduct(req.body);
      res.status(201).json(product);
    } catch (error) {
      logError(error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

/**
 * @route GET /api/products/:id
 * @desc Get product details
 * @access Public
 */
router.get(
  '/:id',
  param('id').isUUID().withMessage('Invalid product ID'),
  handleValidationErrors,
  async (req, res) => {
    try {
      const product = await getProduct(req.params.id);
      if (!product) {
        return res.status(404).json({ error: 'Product not found' });
      }
      res.json(product);
    } catch (error) {
      logError(error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

/**
 * @route PUT /api/products/:id
 * @desc Update a product
 * @access Private (Admin only)
 */
router.put(
  '/:id',
  authenticate,
  authorize('admin'),
  param('id').isUUID().withMessage('Invalid product ID'),
  body('name').optional().isString().withMessage('Name must be a string'),
  body('description').optional().isString().withMessage('Description must be a string'),
  body('price').optional().isFloat({ gt: 0 }).withMessage('Price must be a positive number'),
  handleValidationErrors,
  async (req, res) => {
    try {
      const updatedProduct = await updateProduct(req.params.id, req.body);
      if (!updatedProduct) {
        return res.status(404).json({ error: 'Product not found' });
      }
      res.json(updatedProduct);
    } catch (error) {
      logError(error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

/**
 * @route DELETE /api/products/:id
 * @desc Delete a product
 * @access Private (Admin only)
 */
router.delete(
  '/:id',
  authenticate,
  authorize('admin'),
  param('id').isUUID().withMessage('Invalid product ID'),
  handleValidationErrors,
  async (req, res) => {
    try {
      const success = await deleteProduct(req.params.id);
      if (!success) {
        return res.status(404).json({ error: 'Product not found' });
      }
      res.status(204).send();
    } catch (error) {
      logError(error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

export default router;