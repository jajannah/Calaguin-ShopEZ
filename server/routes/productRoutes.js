const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProductById,
  addProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

// Public catalog routes
router.route('/')
  .get(getProducts)
  .post(protect, admin, addProduct); // Admin CRUD

router.route('/:id')
  .get(getProductById)
  .put(protect, admin, updateProduct) // Admin CRUD
  .delete(protect, admin, deleteProduct); // Admin CRUD

module.exports = router;
