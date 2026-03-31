const express = require('express');
const router = express.Router();
const llmController = require('../controllers/llm.controller');

// POST /api/v1/llm/extract
router.post('/extract', llmController.extract);

module.exports = router;
