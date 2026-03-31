const llmService = require('../services/llm.service');

exports.extract = async (req, res, next) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ success: false, message: 'Text is required' });
    const extracted = await llmService.extractBrandData(text);
    res.json({ success: true, data: extracted });
  } catch (err) {
    next(err);
  }
};
