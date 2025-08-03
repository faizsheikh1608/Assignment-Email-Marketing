const mongoose = require('mongoose');

const stepSchema = new mongoose.Schema({
  stepType: {
    type: String,
    enum: ['delay', 'email'],
    required: true,
  },
  delayTime: {
    type: Number,
    required: function () {
      return this.stepType === 'delay';
    },
  },
  mailSubject: {
    type: String,
    required: function () {
      return this.stepType === 'email';
    },
  },
  mailText: {
    type: String,
    required: function () {
      return this.stepType === 'email';
    },
  },
});

const sequenceSchema = new mongoose.Schema({
  campaignId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'campaign',
    required: true,
  },
  sequence: [stepSchema],
});

module.exports = mongoose.model('Sequence', sequenceSchema);
