import { Router } from 'express';
import { getAllSweets, searchSweets } from '../controllers/sweets.controller';
import {
  createSweet,
  updateSweet,
  deleteSweet,
  restockSweet,
  purchaseSweet,
  featureSweet
} from '../controllers/admin.controller';
import { authMiddleware } from '../middleware/auth.middleware';
import { adminMiddleware } from '../middleware/admin.middleware';
import { validateSweet, validateRestock } from '../middleware/validation.middleware';

const router = Router();

// Public routes
router.get('/', getAllSweets);
router.get('/search', searchSweets);

// Admin-only routes (authMiddleware must run first)
router.post('/', authMiddleware, adminMiddleware, validateSweet, createSweet);
router.put('/:id', authMiddleware, adminMiddleware, validateSweet, updateSweet);
router.delete('/:id', authMiddleware, adminMiddleware, deleteSweet);
router.post('/:id/restock', authMiddleware, adminMiddleware, validateRestock, restockSweet);
router.post('/:id/feature', authMiddleware, adminMiddleware, featureSweet);

// User-only routes
router.post('/:id/purchase', authMiddleware, purchaseSweet);

export default router;

