const cleanExtractedText = (text) => {
  if (!text) return '';

  return text
    // Remove extra whitespace
    .replace(/\s+/g, ' ')
    // Remove special characters but keep basic punctuation
    .replace(/[^\w\s.,!?-]/g, '')
    // Fix common OCR errors
    .replace(/[|lI1]/g, '') // Remove common misreads
    // Remove empty lines
    .split('\n')
    .filter(line => line.trim().length > 0)
    .join('\n')
    // Trim
    .trim();
};

module.exports = { cleanExtractedText };