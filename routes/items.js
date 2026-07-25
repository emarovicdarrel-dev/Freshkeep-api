const express = require('express');
const router = express.Router();
const FoodItem = require('../models/FoodItem');

// GET /items - return every item, newest expiry first
router.get('/', async (req, res) => {
  try {
    const items = await FoodItem.find().sort({ expiryMillis: 1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: 'Could not fetch items' });
  }
});

// POST /items - add a new item
// Expects JSON body: { name, category, dateAdded, expiryMillis }
router.post('/', async (req, res) => {
  try {
    const { name, category, dateAdded, expiryMillis } = req.body;

    if (!name || !dateAdded) {
      return res.status(400).json({ error: 'name and dateAdded are required' });
    }

    const newItem = new FoodItem({ name, category, dateAdded, expiryMillis });
    const saved = await newItem.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ error: 'Could not save item' });
  }
});

// DELETE /items/:id - remove an item by its MongoDB _id
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await FoodItem.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ error: 'Item not found' });
    }

    res.json({ message: 'Item deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Could not delete item' });
  }
});

module.exports = router;
