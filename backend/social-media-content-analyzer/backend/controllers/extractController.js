const fs = require('fs');
const path = require('path');
const pdfParse = require('pdf-parse');
const Tesseract = require('tesseract.js');
const { validateFile } = require('../utils/fileValidator');
const { cleanExtractedText } = require('../utils/textCleaner');

const extractText = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    // Validate file
    const validation = validateFile(req.file);
    if (!validation.valid) {
      // Clean up uploaded file
      fs.unlinkSync(req.file.path);
      return res.status(400).json({ error: validation.error });
    }

    const file = req.file;
    let extractedText = '';

    console.log(`Processing file: ${file.originalname} (${file.mimetype})`);

    try {
      // Extract text based on file type
      if (file.mimetype === 'application/pdf') {
        // Extract text from PDF
        const dataBuffer = fs.readFileSync(file.path);
        const pdfData = await pdfParse(dataBuffer);
        extractedText = pdfData.text;
        console.log('PDF text extracted successfully');
      } else if (file.mimetype.startsWith('image/')) {
        // Extract text from image using OCR
        console.log('Starting OCR processing...');
        const result = await Tesseract.recognize(
          file.path,
          'eng',
          {
            logger: (m) => {
              if (m.status === 'recognizing text') {
                console.log(`OCR Progress: ${Math.round(m.progress * 100)}%`);
              }
            }
          }
        );
        extractedText = result.data.text;
        console.log('OCR completed successfully');
      }

      // Clean up - delete uploaded file
      fs.unlinkSync(file.path);

      // Clean extracted text
      const cleanedText = cleanExtractedText(extractedText);

      res.json({ 
        success: true, 
        text: cleanedText || 'No text could be extracted from the file.',
        fileName: file.originalname,
        wordCount: cleanedText.split(/\s+/).length
      });

    } catch (extractionError) {
      console.error('Extraction error:', extractionError);
      
      // Clean up file if it exists
      if (fs.existsSync(file.path)) {
        fs.unlinkSync(file.path);
      }
      
      throw new Error(`Failed to extract text: ${extractionError.message}`);
    }

  } catch (error) {
    console.error('Controller error:', error);
    res.status(500).json({ 
      error: 'Failed to extract text from file',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

module.exports = { extractText };