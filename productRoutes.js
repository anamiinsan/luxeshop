const express = require('express');
const router = express.Router();
const { protect, adminOnly } = require('../middleware/authMiddleware');
const { getDashboard, getAllUsers, deleteUser, createProduct, updateProduct, deleteProduct } = require('../controllers/adminController');
const { getAllOrders, getOrderStats, updateOrderStatus } = require('../controllers/orderController');

router.use(protect, adminOnly);

router.get('/dashboard', getDashboard);
router.get('/users', getAllUsers);
router.delete('/users/:id', deleteUser);
router.post('/products', createProduct);
router.put('/products/:id', updateProduct);
router.delete('/products/:id', deleteProduct);
router.get('/orders', getAllOrders);
router.get('/orders/stats', getOrderStats);
router.put('/orders/:id/status', updateOrderStatus);

module.exports = router;
