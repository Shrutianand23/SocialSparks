import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import '../styles/FileUpload.css';

const FileUpload = ({ onFileProcess, loading }) => {
  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      onFileProcess(acceptedFiles[0]);
    }
  }, [onFileProcess]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'image/*': ['.png', '.jpg', '.jpeg', '.tiff']
    },
    disabled: loading,
    maxSize: 10485760 // 10MB
  });

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      if (file.size > 10485760) {
        alert('File size must be less than 10MB');
        return;
      }
      onFileProcess(file);
    }
  };

  return (
    <div className="upload-section">
      <div 
        {...getRootProps()} 
        className={`upload-container ${isDragActive ? 'active' : ''} ${loading ? 'disabled' : ''}`}
      >
        <input {...getInputProps()} />
        <div className="upload-icon">📄</div>
        {isDragActive ? (
          <p className="upload-text">Drop the file here...</p>
        ) : (
          <>
            <p className="upload-text">Drag & drop a file here, or click to select</p>
            <p className="upload-hint">Supports PDF, PNG, JPG, JPEG, TIFF (Max 10MB)</p>
          </>
        )}
      </div>
      
      <div className="file-input-container">
        <p>or</p>
        <label htmlFor="file-input" className="upload-btn">
          <input
            id="file-input"
            type="file"
            onChange={handleFileSelect}
            accept=".pdf,.png,.jpg,.jpeg,.tiff"
            disabled={loading}
          />
          <span>Choose File</span>
        </label>
      </div>
    </div>
  );
};

export default FileUpload;