const express = require('express');
const router = express.Router();
const uploadController = require('../controllers/upload.controller');
const uploadMiddleware = require('../middleware/upload.middleware');

// POST /api/v1/upload
router.post('/', uploadMiddleware.single('document'), uploadController.uploadDocument);

module.exports = router;
