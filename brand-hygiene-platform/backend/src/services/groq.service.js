const Groq = require('groq-sdk');
const brandExtractionPrompt = require('../prompts/brandExtraction.prompt');
const env = require('../config/env');
const logger = require('../utils/logger');

const client = new Groq({ apiKey: env.groqApiKey });

const callGroq = async (text) => {
  const systemPrompt = brandExtractionPrompt.system;
  const userPrompt = brandExtractionPrompt.user(text);

  let attempts = 0;
  const maxRetries = 3;

  while (attempts < maxRetries) {
    try {
      const chatCompletion = await client.chat.completions.create({
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        model: env.groqModel,
        temperature: 0.2,
        response_format: { type: 'json_object' },
      });

      const raw = chatCompletion.choices[0]?.message?.content;
      return JSON.parse(raw);
    } catch (err) {
      attempts++;
      logger.warn(`Groq attempt ${attempts} failed: ${err.message}`);
      if (attempts >= maxRetries) throw err;
      await new Promise((r) => setTimeout(r, 1000 * attempts));
    }
  }
};

module.exports = { callGroq };
