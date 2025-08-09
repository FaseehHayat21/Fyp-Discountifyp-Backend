const express = require('express');
const router = express.Router();
const Retail = require('../models/Retail');

// POST: Create a new retail vendor
router.post('/', async (req, res) => {
  try {
    const newRetail = new Retail(req.body);
    await newRetail.save();
    res.status(201).json({ message: 'Retail vendor added successfully', data: newRetail });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// GET: Fetch all retail vendors
router.get('/', async (req, res) => {
  try {
    const vendors = await Retail.find();
    res.status(200).json(vendors);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
