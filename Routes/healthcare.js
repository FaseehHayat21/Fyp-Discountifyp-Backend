const express = require('express');
const router = express.Router();
const Healthcare = require('../models/Healthcare');

// POST: Create new healthcare entry
router.post('/', async (req, res) => {
  try {
    const newHealthcare = new Healthcare(req.body);
    await newHealthcare.save();
    res.status(201).json({ message: 'Healthcare entry created successfully', data: newHealthcare });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// GET: Fetch all healthcare entries
router.get('/', async (req, res) => {
  try {
    const entries = await Healthcare.find();
    res.status(200).json(entries);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
