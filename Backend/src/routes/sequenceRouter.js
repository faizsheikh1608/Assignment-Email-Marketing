const express = require('express');
const Sequence = require('../model/sequence');
const router = express.Router();

//Post
router.post('/sequence', async (req, res) => {
  try {
    const { sequence, campaignId } = req.body;

    const newSequence = new Sequence({ sequence, campaignId });

    const result = await newSequence.save();

    res.json({ data: result });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

//get
router.get('/sequence/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const seq = await Sequence.findById(id);

    if (!seq) {
      return res.status(404).json({ message: 'Data not found ' });
    }

    res.json({ data: seq });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
