import express from 'express';
import { protect } from './auth.js';

import { addToCart, getCart } from '../controllers/cartContoller.js';

const router = express.Router();

router.post('/add', protect, addToCart);

router.get('/', protect, getCart);

export default router;