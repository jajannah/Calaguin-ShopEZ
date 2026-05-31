const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  getUsers,
  deleteUser,
} = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

// All admin panel routes require auth + admin role
router.use(protect);
router.use(admin);

router.route('/dashboard')
  .get(getDashboardStats);

router.route('/users')
  .get(getUsers);

router.route('/users/:id')
  .delete(deleteUser);

module.exports = router;
