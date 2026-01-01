const express = require('express');
const router = express.Router();
const Request = require('../models/Request');
const Subscription = require('../models/Subscription');
const protect = require('../middleware/authMiddleware');

// CREATE BUY / REQUEST
router.post('/', protect, async (req, res) => {
  const { subscriptionId } = req.body;

  const subscription = await Subscription.findById(subscriptionId).populate('owner');

  if (!subscription) {
    return res.status(404).json({ message: 'Subscription not found' });
  }

  const request = await Request.create({
    subscription: subscription._id,
    buyer: req.user._id,
    seller: subscription.owner._id,
  });

  res.status(201).json(request);
});

// GET REQUESTS FOR SELLER
router.get('/seller', protect, async (req, res) => {
  const requests = await Request.find({ seller: req.user._id })
    .populate('subscription')
    .populate('buyer', 'name email');

  res.json(requests);
});

// UPDATE REQUEST STATUS
router.put('/:id', protect, async (req, res) => {
  const { status } = req.body;

  const request = await Request.findById(req.params.id);

  if (!request) {
    return res.status(404).json({ message: 'Request not found' });
  }

  request.status = status;
  await request.save();

  res.json(request);
});

module.exports = router;
