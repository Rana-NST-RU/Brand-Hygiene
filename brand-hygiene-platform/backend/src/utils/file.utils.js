const fs = require('fs');
const path = require('path');

const deleteFile = (filePath) => {
  if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
};

const getFileExtension = (filename) => path.extname(filename).toLowerCase();

module.exports = { deleteFile, getFileExtension };
