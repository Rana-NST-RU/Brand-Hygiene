import React, { useState, useRef } from 'react';
import { uploadDocument } from '../api/brandApi';
import StatusMessage from './StatusMessage';

const ALLOWED_EXTENSIONS = ['.pdf', '.txt', '.docx'];
const MAX_SIZE_MB = 10;

const formatFileSize = (bytes) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const DocumentUpload = ({ onTextExtracted }) => {
  const [file, setFile] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState(null);
  const inputRef = useRef(null);

  const validateFile = (f) => {
    const ext = '.' + f.name.split('.').pop().toLowerCase();
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      setStatus({ type: 'error', msg: `Unsupported file type. Allowed: ${ALLOWED_EXTENSIONS.join(', ')}` });
      return false;
    }
    if (f.size > MAX_SIZE_MB * 1024 * 1024) {
      setStatus({ type: 'error', msg: `File too large. Maximum size: ${MAX_SIZE_MB}MB` });
      return false;
    }
    return true;
  };

  const handleFile = (f) => {
    if (!validateFile(f)) return;
    setFile(f);
    setStatus(null);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files.length) handleFile(e.dataTransfer.files[0]);
  };

  const handleDragOver = (e) => { e.preventDefault(); setDragOver(true); };
  const handleDragLeave = () => setDragOver(false);

  const handleChange = (e) => {
    if (e.target.files.length) handleFile(e.target.files[0]);
  };

  const removeFile = (e) => {
    e.stopPropagation();
    setFile(null);
    setStatus(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    setStatus(null);
    try {
      const formData = new FormData();
      formData.append('document', file);
      const res = await uploadDocument(formData);
      const { text } = res.data.data;
      setStatus({ type: 'success', msg: 'Document uploaded and processed successfully!' });
      if (onTextExtracted) onTextExtracted(text);
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Upload failed';
      setStatus({ type: 'error', msg });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="glass-card">
      <h3 className="card-title">📄 Upload Brand Document</h3>
      <p className="card-description">
        Upload a PDF or text file containing your brand guidelines. Our AI will extract key brand data automatically.
      </p>

      {status && (
        <StatusMessage
          type={status.type}
          message={status.msg}
          onDismiss={() => setStatus(null)}
        />
      )}

      <div
        className={`upload-zone ${dragOver ? 'drag-over' : ''} ${file ? 'has-file' : ''}`}
        onClick={() => inputRef.current?.click()}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        id="upload-drop-zone"
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.txt,.docx"
          style={{ display: 'none' }}
          onChange={handleChange}
          id="upload-file-input"
        />

        {!file ? (
          <>
            <span className="upload-icon">☁️</span>
            <p className="upload-title">Drag & drop your file here</p>
            <p className="upload-hint">or click to browse · PDF, TXT, DOCX · Max {MAX_SIZE_MB}MB</p>
          </>
        ) : (
          <>
            <span className="upload-icon">📎</span>
            <p className="upload-title">File ready</p>
            <div className="upload-file-info">
              <span className="upload-file-name">{file.name}</span>
              <span className="upload-file-size">{formatFileSize(file.size)}</span>
              <button className="upload-remove" onClick={removeFile} title="Remove file">✕</button>
            </div>
          </>
        )}
      </div>

      {uploading && (
        <div className="progress-bar-container">
          <div className="progress-bar-fill indeterminate" />
        </div>
      )}

      <button
        className="btn btn-primary btn-full"
        style={{ marginTop: '1rem' }}
        onClick={handleUpload}
        disabled={!file || uploading}
        id="upload-submit-btn"
      >
        {uploading ? (
          <><span className="spinner" /> Processing...</>
        ) : (
          '⬆ Upload & Extract Text'
        )}
      </button>
    </div>
  );
};

export default DocumentUpload;
