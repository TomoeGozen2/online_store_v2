import express from 'express';
import { protect } from './auth.js';

import { addToCart, getCart, removeFromCart} from '../controllers/cartContoller.js';

const router = express.Router();

router.post('/add', protect, addToCart);

router.get('/', protect, getCart);
router.delete("/remove", protect, removeFromCart);

export default router;