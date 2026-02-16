import React, { useState } from 'react';
import './styles/App.css';
import FileUpload from './components/Fileupload';
import AnalysisResult from './components/AnalysisResult';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import { processFile } from './utils/api';

function App() {
  const [extractedText, setExtractedText] = useState('');
  const [analysis, setAnalysis] = useState('');
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState('');
  const [error, setError] = useState('');

  const handleFileProcess = async (file) => {
    setLoading(true);
    setError('');
    setFileName(file.name);
    setExtractedText('');
    setAnalysis('');

    try {
      const result = await processFile(file);
      setExtractedText(result.text);
      setAnalysis(result.analysis);
    } catch (error) {
      setError(error.message || 'Error processing file. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>📊 SocialSparks - Spark engagement with your posts</h1>
        <p className="subtitle">Upload your document and get AI-powered engagement suggestions</p>
      </header>
      
      <main className="main-container">
        <FileUpload onFileProcess={handleFileProcess} loading={loading} />
        
        {loading && <LoadingSpinner fileName={fileName} />}
        
        {error && <ErrorMessage message={error} />}
        
        {extractedText && !loading && (
          <div className="extracted-text">
            <h3>📄 Extracted Text:</h3>
            <p>{extractedText}</p>
          </div>
        )}
        
        {analysis && !loading && (
          <AnalysisResult analysis={analysis} />
        )}
      </main>
      
      <footer>
        <p>© 2026 Social Spark</p>
      </footer>
    </div>
  );
}

export default App;