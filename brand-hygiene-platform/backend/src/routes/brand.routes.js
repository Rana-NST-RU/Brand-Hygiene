const express = require('express');
const router = express.Router();
const brandController = require('../controllers/brand.controller');

// POST /api/v1/brand/onboard
router.post('/onboard', brandController.onboard);

// GET /api/v1/brand/:name
router.get('/:name', brandController.getByName);

module.exports = router;
