const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');

// Placeholder cargo routes - you can implement cargo controller later
router.get('/', authenticateToken, (req, res) => {
  res.json([]);
});

router.post('/', authenticateToken, (req, res) => {
  res.json({ message: 'Cargo created' });
});

module.exports = router; 