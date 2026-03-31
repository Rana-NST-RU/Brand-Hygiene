// Placeholder for JWT authentication middleware
// TODO: Implement JWT verification

const authMiddleware = (req, res, next) => {
  // Example: const token = req.headers.authorization?.split(' ')[1];
  next();
};

module.exports = authMiddleware;
