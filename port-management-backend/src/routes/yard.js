const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');

// Placeholder yard routes - you can implement yard controller later
router.get('/', authenticateToken, (req, res) => {
  res.json([]);
});

module.exports = router; 