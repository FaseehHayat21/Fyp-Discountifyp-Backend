const express = require('express');
const router = express.Router();
const Eateries = require('../models/Eateries');

// POST: Add Eatery
router.post('/', async (req, res) => {
  try {
    const { cuisineType, location, menuSpecialties } = req.body;
    const newEatery = new Eateries({ cuisineType, location, menuSpecialties });
    const savedEatery = await newEatery.save();
    res.status(201).json({ message: 'Eatery added', data: savedEatery });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET: Fetch all Eateries
router.get('/', async (req, res) => {
  try {
    const eateries = await Eateries.find().sort({ createdAt: -1 });
    res.json(eateries);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
