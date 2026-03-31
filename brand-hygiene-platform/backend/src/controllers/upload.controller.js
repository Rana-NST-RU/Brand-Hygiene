const documentService = require('../services/document.service');

exports.uploadDocument = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: 'No file uploaded' });
    const result = await documentService.processFile(req.file);
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
};
