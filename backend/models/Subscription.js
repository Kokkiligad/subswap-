const mongoose = require('mongoose');

const subscriptionSchema = new mongoose.Schema(
  {
    platform: {
      type: String,
      required: true, // Netflix, Spotify, etc.
    },
    duration: {
      type: String,
      required: true, // 1 month, 3 months, etc.
    },
    price: {
      type: Number,
      required: true,
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Subscription', subscriptionSchema);
