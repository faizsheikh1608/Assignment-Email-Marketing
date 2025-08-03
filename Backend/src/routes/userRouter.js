const express = require('express');
const User = require('../model/user');
const router = express.Router();

//post
router.post('/user', async (req, res) => {
  try {
    const { mail, campaignId } = req.body;

    const existing = await User.findOne({ mail, campaignId });

    if (existing) {
      return res.status(400).json({ message: 'User already exist !' });
    }

    const user = new User({ mail, campaignId });

    const data = await user.save();

    res.json({ data });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

//update user current
router.put('/user/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { campaignId } = req.body;

    const user = await User.findOne({ _id: id, campaignId });

    if (!user) {
      return res.status(404).json({ message: 'Data not found !' });
    }

    user.current = user.current + 1;

    const data = await user.save();

    res.json({ data });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
