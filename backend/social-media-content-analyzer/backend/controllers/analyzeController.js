const { analyzeEngagement } = require('../utils/engagementAnalyzer');

const analyzeContent = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ error: 'No text provided for analysis' });
    }

    if (typeof text !== 'string') {
      return res.status(400).json({ error: 'Invalid text format' });
    }

    if (text.length > 10000) {
      return res.status(400).json({ error: 'Text too long. Maximum 10000 characters allowed.' });
    }

    console.log(`Analyzing text: ${text.length} characters`);

    // Generate engagement analysis
    const analysis = analyzeEngagement(text);

    res.json({ 
      success: true, 
      analysis: analysis,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({ 
      error: 'Failed to analyze content',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

module.exports = { analyzeContent };