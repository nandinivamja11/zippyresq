const express = require('express');
const router = express.Router();
const Help = require('../models/Help');

router.post('/', async (req, res) => {
  try {
    const help = new Help(req.body);
    await help.save();
    res.status(201).json({ message: 'Help request received', help });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const items = await Help.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
