const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');

// Dashboard data
router.get('/dashboard', authenticateToken, (req, res) => {
  res.json({
    totalVessels: 2,
    totalCargo: 2,
    yardUtilization: 75,
    activeFreight: 8
  });
});

// Vessel traffic data
router.get('/vessel-traffic', authenticateToken, (req, res) => {
  res.json([
    { date: '2024-01-01', arrivals: 5, departures: 3 },
    { date: '2024-01-02', arrivals: 3, departures: 4 },
    { date: '2024-01-03', arrivals: 7, departures: 2 }
  ]);
});

// Cargo distribution data
router.get('/cargo-distribution', authenticateToken, (req, res) => {
  res.json([
    { type: 'CONTAINER', count: 45, percentage: 60 },
    { type: 'BULK', count: 20, percentage: 27 },
    { type: 'LIQUID', count: 10, percentage: 13 }
  ]);
});

module.exports = router; 