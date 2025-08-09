const express = require('express');
const router = express.Router();
const Fashion = require('../models/Fashion');

// POST: Create new fashion entry
router.post('/', async (req, res) => {
  try {
    const newFashion = new Fashion(req.body);
    await newFashion.save();
    res.status(201).json({ message: 'Fashion entry created successfully', data: newFashion });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// GET: Fetch all fashion entries
router.get('/', async (req, res) => {
  try {
    const entries = await Fashion.find();
    res.status(200).json(entries);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
