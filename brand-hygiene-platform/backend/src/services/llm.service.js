const groqService = require('./groq.service');

const extractBrandData = async (text) => {
  return groqService.callGroq(text);
};

module.exports = { extractBrandData };
