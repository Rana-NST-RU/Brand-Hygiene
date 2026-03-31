const fs = require('fs');
const path = require('path');
const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');

const processFile = async (file) => {
  const ext = path.extname(file.originalname).toLowerCase();
  let text = '';

  try {
    if (ext === '.pdf') {
      const dataBuffer = fs.readFileSync(file.path);
      const data = await pdfParse(dataBuffer);
      text = data.text;
    } else if (ext === '.txt') {
      text = fs.readFileSync(file.path, 'utf-8');
    } else if (ext === '.docx') {
      const result = await mammoth.extractRawText({ path: file.path });
      text = result.value;
    } else {
      throw new Error(`Unsupported file type: ${ext}`);
    }

    return { text, mimeType: file.mimetype };
  } finally {
    // Delete the file after extracting text so uploads don't pile up
    if (fs.existsSync(file.path)) {
      fs.unlinkSync(file.path);
    }
  }
};

module.exports = { processFile };
