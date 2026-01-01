const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const {
  createSubscription,
  getMySubscriptions,
  getAllSubscriptions,
  deleteSubscription,
  updateSubscription,
} = require('../controllers/subscriptionController');

router.post('/', authMiddleware, createSubscription);        // SELL
router.get('/mine', authMiddleware, getMySubscriptions);     // My subs
router.get('/', getAllSubscriptions);                        // Marketplace
router.delete('/:id', authMiddleware, deleteSubscription);   // Delete
router.put('/:id', authMiddleware, updateSubscription);      // Update

module.exports = router;

