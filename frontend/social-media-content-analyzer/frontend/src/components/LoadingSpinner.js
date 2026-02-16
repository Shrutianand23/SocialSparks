import React from 'react';
import '../styles/LoadingSpinner.css';

const LoadingSpinner = ({ fileName }) => {
  return (
    <div className="loader-container">
      <div className="loader"></div>
      <p className="loading-text">Processing {fileName}...</p>
      <p className="loading-subtext">This may take a few moments</p>
    </div>
  );
};

export default LoadingSpinner;