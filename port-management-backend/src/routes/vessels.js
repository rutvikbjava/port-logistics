const express = require('express');
const router = express.Router();
const vesselController = require('../controllers/vesselController');
const { authenticateToken } = require('../middleware/auth');

// Get all vessels
router.get('/', authenticateToken, vesselController.getAllVessels);

// Create new vessel
router.post('/', authenticateToken, vesselController.createVessel);

// Update vessel status
router.patch('/:id/status', authenticateToken, vesselController.updateVesselStatus);

module.exports = router; 