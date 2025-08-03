const express = require('express');
const campaign = require('../model/campaign');
const router = express.Router();

//post
router.post('/campaign', async (req, res) => {
  try {
    const { name } = req.body;

    const camp = new campaign({ name });

    const data = await camp.save();

    res.json({ data });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

//get id
router.get('/campaign/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const camp = await campaign.findById(id);

    if (!camp) {
      return res.status(404).json({ messgae: 'campaign not found' });
    }

    res.json({ data: camp });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
