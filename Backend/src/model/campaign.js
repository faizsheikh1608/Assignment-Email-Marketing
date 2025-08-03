const mongoose = require('mongoose');
const Sequence = require('./sequence');

const campaignSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    /* sequenceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Sequence',
      required: true,
    },*/
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('campaign', campaignSchema);
