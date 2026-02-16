import axios from 'axios';

// Replace with your actual backend URL after deployment
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const processFile = async (file) => {
  const formData = new FormData();
  formData.append('file', file);

  try {
    // Extract text from file
    const extractResponse = await axios.post(`${API_URL}/extract-text`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      timeout: 30000, // 30 second timeout
    });

    if (!extractResponse.data.success) {
      throw new Error(extractResponse.data.error || 'Failed to extract text');
    }

    const text = extractResponse.data.text;

    // Analyze the extracted text
    const analyzeResponse = await axios.post(`${API_URL}/analyze-content`, {
      text: text
    });

    if (!analyzeResponse.data.success) {
      throw new Error(analyzeResponse.data.error || 'Failed to analyze content');
    }

    return {
      text: text,
      analysis: analyzeResponse.data.analysis
    };

  } catch (error) {
    if (error.code === 'ECONNABORTED') {
      throw new Error('Request timeout. Please try again.');
    }
    if (error.response) {
      throw new Error(error.response.data.error || 'Server error occurred');
    }
    if (error.request) {
      throw new Error('Cannot connect to server. Please check if backend is running.');
    }
    throw new Error(error.message || 'An unexpected error occurred');
  }
};