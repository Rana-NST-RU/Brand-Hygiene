const logger = require('../utils/logger');

// Global error handling middleware
const errorMiddleware = (err, req, res, next) => {
  logger.error(err.message || 'Internal Server Error');
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
};

module.exports = errorMiddleware;
