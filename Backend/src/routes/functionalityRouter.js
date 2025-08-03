const express = require('express');
const campaign = require('../model/campaign');
const Sequence = require('../model/sequence');
const User = require('../model/user');
const sendingEmail = require('../helper/sendingEmail');
const router = express.Router();

//send Email
router.post('/execute/:campaignId', async (req, res) => {
  try {
    const { campaignId } = req.params;

    const campaigns = await campaign.findById(campaignId);

    if (!campaigns) {
      return res.status(404).json({ Message: 'campaign not found !' });
    }

    const sequenceDoc = await Sequence.findOne({ campaignId });
    if (!sequenceDoc) {
      return res.status(404).json({ message: 'Sequence not found!' });
    }

    const steps = sequenceDoc.sequence;

    const users = await User.find({ campaignId: campaigns._id });
    if (!users.length) {
      return res.status(404).json({ message: 'No users found!' });
    }

    for (let user of users) {
      const currentStep = steps[user.current];
      if (!currentStep) continue;

      if (currentStep.stepType === 'delay') {
        const delayMs = currentStep.delayTime * 24 * 60 * 60 * 1000;
        await new Promise((resolve) => setTimeout(resolve, delayMs));
      } else if (currentStep.stepType === 'email') {
        await sendingEmail(
          user.mail,
          currentStep.mailSubject,
          currentStep.mailText
        );
      }

      // Move to next step if exists
      if (user.current + 1 < steps.length) {
        user.current += 1;
        await user.save();
      }
    }

    res.json({ Message: 'campaign completed !' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
