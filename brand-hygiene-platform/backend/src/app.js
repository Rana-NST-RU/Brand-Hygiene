const express = require('express');
const cors = require('cors');
const errorMiddleware = require('./middleware/error.middleware');
const brandRoutes = require('./routes/brand.routes');
const uploadRoutes = require('./routes/upload.routes');
const llmRoutes = require('./routes/llm.routes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/v1/brand', brandRoutes);
app.use('/api/v1/upload', uploadRoutes);
app.use('/api/v1/llm', llmRoutes);

// Health check
app.get('/health', (req, res) => res.json({ status: 'ok' }));

// Error handling (must be last)
app.use(errorMiddleware);

module.exports = app;
