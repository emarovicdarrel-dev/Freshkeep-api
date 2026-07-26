const express = require('express');
const router = express.Router();
const FoodItem = require('../models/FoodItem');
const requireAuth = require('../middleware/auth');

router.use(requireAuth);

router.get('/', async (req, res) => {
  try {
    const items = await FoodItem.find({ userId: req.userId }).sort({ expiryMillis: 1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: 'Could not fetch items' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { name, category, dateAdded, expiryMillis } = req.body;

    if (!name || !dateAdded) {
      return res.status(400).json({ error: 'name and dateAdded are required' });
    }

    const newItem = new FoodItem({
      userId: req.userId,
      name,
      category,
      dateAdded,
      expiryMillis
    });
    const saved = await newItem.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ error: 'Could not save item' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const deleted = await FoodItem.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId
    });

    if (!deleted) {
      return res.status(404).json({ error: 'Item not found' });
    }

    res.json({ message: 'Item deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Could not delete item' });
  }
});

module.exports = router;
