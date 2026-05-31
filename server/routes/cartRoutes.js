const express = require('express');
const router = express.Router();
const {
  getCart,
  addToCart,
  updateCartQuantity,
  removeFromCart,
} = require('../controllers/cartController');
const { protect } = require('../middleware/authMiddleware');

// All cart operations require authentication
router.use(protect);

router.route('/')
  .get(getCart)
  .post(addToCart);

router.route('/:id')
  .put(updateCartQuantity)
  .delete(removeFromCart);

module.exports = router;
