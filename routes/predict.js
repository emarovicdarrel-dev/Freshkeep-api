const express = require('express');
const router = express.Router();
const foodDatabase = require('../data/foodDatabase');

router.get('/', (req, res) => {
  const foodQuery = (req.query.food || '').toLowerCase().trim();
  const storage = (req.query.storage || '').toLowerCase().trim();

  if (!foodQuery || !storage) {
    return res.status(400).json({ error: 'Provide both food and storage (counter, fridge, or freezer)' });
  }

  if (!['counter', 'fridge', 'freezer'].includes(storage)) {
    return res.status(400).json({ error: 'storage must be counter, fridge, or freezer' });
  }

  let match = foodDatabase.find((item) => item.name === foodQuery);
  if (!match) {
    match = foodDatabase.find(
      (item) => foodQuery.includes(item.name) || item.name.includes(foodQuery)
    );
  }

  if (!match) {
    return res.status(404).json({
      error: `No data for "${foodQuery}" yet - set the expiry manually`,
    });
  }

  const days = match[storage];

  if (days === null || days === undefined) {
    return res.status(200).json({
      food: match.name,
      category: match.category,
      storage,
      estimatedDays: null,
      message: `${match.name} isn't typically stored this way - try a different storage method`,
    });
  }

  res.json({
    food: match.name,
    category: match.category,
    storage,
    estimatedDays: days,
    source: 'USDA FoodKeeper / FDA storage guidance (general estimate)',
  });
});

router.get('/search', (req, res) => {
  const q = (req.query.q || '').toLowerCase().trim();

  if (!q) {
    return res.json([]);
  }

  const matches = foodDatabase
    .filter((item) => item.name.includes(q))
    .map((item) => ({ name: item.name, category: item.category }))
    .slice(0, 8);

  res.json(matches);
});

module.exports = router;
