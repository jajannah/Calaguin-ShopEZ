const express = require('express');
const router = express.Router();
const {
  createOrder,
  getUserOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
  deleteOrder,
} = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

// All order operations require authentication
router.use(protect);

// Customer checkout & user-specific order queries
router.route('/')
  .post(createOrder)
  .get(admin, getAllOrders); // Admin can query all orders globally

router.route('/myorders')
  .get(getUserOrders);

router.route('/:id')
  .get(getOrderById)
  .delete(admin, deleteOrder); // Admin deletion

// Admin order status updating
router.route('/:id/status')
  .put(admin, updateOrderStatus);

module.exports = router;
