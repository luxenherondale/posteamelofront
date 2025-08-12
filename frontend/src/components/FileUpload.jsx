import React, { useState, useRef } from 'react';
import { formatFileSize } from '../utils/helpers';

/**
 * Reusable FileUpload component for handling file uploads
 * @param {function} onFileSelect - Function called when files are selected
 * @param {function} onFileRemove - Function called when a file is removed
 * @param {string} accept - MIME types to accept (e.g., "image/*,.pdf")
 * @param {boolean} multiple - Whether to allow multiple file selection
 * @param {number} maxSize - Maximum file size in bytes
 * @param {number} maxFiles - Maximum number of files allowed (when multiple is true)
 * @param {string} className - Additional CSS classes
 */
const FileUpload = ({
  onFileSelect,
  onFileRemove,
  accept = '*/*',
  multiple = false,
  maxSize = 5 * 1024 * 1024, // 5MB default
  maxFiles = 5,
  className = '',
  ...props
}) => {
  const [files, setFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [errors, setErrors] = useState([]);
  const fileInputRef = useRef(null);

  // Handle file selection
  const handleFileSelect = (selectedFiles) => {
    const newErrors = [];
    const newFiles = [...files];
    
    // Convert FileList to array and process each file
    Array.from(selectedFiles).forEach(file => {
      // Check file size
      if (file.size > maxSize) {
        newErrors.push(`"${file.name}" exceeds the maximum file size of ${formatFileSize(maxSize)}`);
        return;
      }
      
      // Check if we've reached max files
      if (multiple && newFiles.length >= maxFiles) {
        newErrors.push(`Maximum of ${maxFiles} files allowed`);
        return;
      }
      
      // Add file to array
      newFiles.push(file);
    });
    
    // Update state
    if (multiple) {
      setFiles(newFiles.slice(0, maxFiles));
    } else {
      setFiles(newFiles.slice(-1)); // Only keep the last file for single file upload
    }
    
    setErrors(newErrors);
    
    // Call onFileSelect with the updated files
    if (onFileSelect) {
      onFileSelect(multiple ? newFiles.slice(0, maxFiles) : newFiles.slice(-1));
    }
  };

  // Handle file input change
  const handleInputChange = (e) => {
    handleFileSelect(e.target.files);
  };

  // Handle file removal
  const handleRemoveFile = (index) => {
    const newFiles = [...files];
    newFiles.splice(index, 1);
    setFiles(newFiles);
    
    if (onFileRemove) {
      onFileRemove(index, newFiles);
    }
  };

  // Handle drag events
  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isDragging) {
      setIsDragging(true);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileSelect(e.dataTransfer.files);
    }
  };

  // Trigger file input click
  const openFileDialog = () => {
    fileInputRef.current.click();
  };

  // Get file icon based on type
  const getFileIcon = (file) => {
    if (file.type.startsWith('image/')) {
      return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
          <circle cx="8.5" cy="8.5" r="1.5"></circle>
          <polyline points="21 15 16 10 5 21"></polyline>
        </svg>
      );
    } else if (file.type.startsWith('video/')) {
      return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect>
          <line x1="7" y1="2" x2="7" y2="22"></line>
          <line x1="17" y1="2" x2="17" y2="22"></line>
          <line x1="2" y1="12" x2="22" y2="12"></line>
          <line x1="2" y1="7" x2="7" y2="7"></line>
          <line x1="2" y1="17" x2="7" y2="17"></line>
          <line x1="17" y1="17" x2="22" y2="17"></line>
          <line x1="17" y1="7" x2="22" y2="7"></line>
        </svg>
      );
    } else if (file.type === 'application/pdf') {
      return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
          <polyline points="14 2 14 8 20 8"></polyline>
          <line x1="16" y1="13" x2="8" y2="13"></line>
          <line x1="16" y1="17" x2="8" y2="17"></line>
          <polyline points="10 9 9 9 8 9"></polyline>
        </svg>
      );
    } else {
      return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
          <polyline points="14 2 14 8 20 8"></polyline>
        </svg>
      );
    }
  };

  return (
    <div className={`file-upload ${className}`} {...props}>
      {/* Hidden file input */}
      <input
        type="file"
        ref={fileInputRef}
        className="file-upload-input"
        onChange={handleInputChange}
        accept={accept}
        multiple={multiple}
        style={{ display: 'none' }}
      />
      
      {/* Drop zone */}
      <div
        className={`file-upload-dropzone ${isDragging ? 'dragging' : ''}`}
        onClick={openFileDialog}
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="file-upload-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="17 8 12 3 7 8"></polyline>
            <line x1="12" y1="3" x2="12" y2="15"></line>
          </svg>
        </div>
        <div className="file-upload-text">
          <p>Drag and drop files here, or click to select files</p>
          <p className="file-upload-info">
            {multiple 
              ? `Up to ${maxFiles} files, max ${formatFileSize(maxSize)} each` 
              : `Max file size: ${formatFileSize(maxSize)}`}
          </p>
        </div>
      </div>
      
      {/* Error messages */}
      {errors.length > 0 && (
        <div className="file-upload-errors">
          {errors.map((error, index) => (
            <div key={index} className="file-upload-error">{error}</div>
          ))}
        </div>
      )}
      
      {/* File list */}
      {files.length > 0 && (
        <ul className="file-upload-list">
          {files.map((file, index) => (
            <li key={index} className="file-upload-item">
              <div className="file-upload-item-icon">
                {getFileIcon(file)}
              </div>
              <div className="file-upload-item-info">
                <div className="file-upload-item-name" title={file.name}>
                  {file.name}
                </div>
                <div className="file-upload-item-size">
                  {formatFileSize(file.size)}
                </div>
              </div>
              <button
                type="button"
                className="file-upload-item-remove"
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemoveFile(index);
                }}
                aria-label={`Remove ${file.name}`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default FileUpload;
