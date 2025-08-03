const mongoose = require('mongoose');
const campaign = require('./campaign');

const userSchema = new mongoose.Schema(
  {
    mail: {
      type: String,
      required: true,
    },
    campaignId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'campaign',
      required: true,
    },
    current: {
      type: Number,
      required: true,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('User', userSchema);
