const Subscription = require('../models/Subscription');

/**
 * SELL subscription
 */
exports.createSubscription = async (req, res) => {
  try {
    const { platform, duration, price } = req.body;

    const subscription = await Subscription.create({
      platform,
      duration,
      price,
      owner: req.user.id,
    });

    res.status(201).json(subscription);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create subscription' });
  }
};

/**
 * Get logged-in user's subscriptions
 */
exports.getMySubscriptions = async (req, res) => {
  try {
    const subscriptions = await Subscription.find({ owner: req.user.id });
    res.json(subscriptions);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch subscriptions' });
  }
};

/**
 * Marketplace – all subscriptions
 */
exports.getAllSubscriptions = async (req, res) => {
  try {
    const subscriptions = await Subscription.find().populate(
      'owner',
      'name email'
    );
    res.json(subscriptions);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch marketplace' });
  }
};

/**
 * Delete subscription (OWNER ONLY)
 */
exports.deleteSubscription = async (req, res) => {
  try {
    const subscription = await Subscription.findById(req.params.id);

    if (!subscription) {
      return res.status(404).json({ message: 'Subscription not found' });
    }

    if (subscription.owner.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await subscription.deleteOne();
    res.json({ message: 'Subscription deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete subscription' });
  }
};

/**
 * Update subscription (OWNER ONLY)
 */
exports.updateSubscription = async (req, res) => {
  try {
    const subscription = await Subscription.findById(req.params.id);

    if (!subscription) {
      return res.status(404).json({ message: 'Subscription not found' });
    }

    if (subscription.owner.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { platform, duration, price } = req.body;

    subscription.platform = platform || subscription.platform;
    subscription.duration = duration || subscription.duration;
    subscription.price = price || subscription.price;

    await subscription.save();
    res.json(subscription);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update subscription' });
  }
};
