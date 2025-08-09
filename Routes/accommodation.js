const express = require('express');
const router = express.Router();
const Accommodation = require('../models/Accommodation');

// POST: Create a new accommodation entry
router.post('/', async (req, res) => {
  try {
    const newAccommodation = new Accommodation(req.body);
    await newAccommodation.save();
    res.status(201).json({ message: 'Accommodation added successfully', data: newAccommodation });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// GET: Fetch all accommodations
router.get('/', async (req, res) => {
  try {
    const accommodations = await Accommodation.find();
    res.status(200).json(accommodations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
