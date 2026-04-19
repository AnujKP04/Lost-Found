import { useState, useRef } from 'react';
import './ImageUpload.css';

export default function ImageUpload({ onImageSelect, preview, required, error }) {
  const [dragOver, setDragOver] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(preview || null);
  const inputRef = useRef();

  const handleFile = (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    setPreviewUrl(URL.createObjectURL(file));
    onImageSelect(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const handleChange = (e) => {
    handleFile(e.target.files[0]);
  };

  const handleRemove = (e) => {
    e.stopPropagation();
    setPreviewUrl(null);
    onImageSelect(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className={`image-upload ${dragOver ? 'drag-over' : ''} ${error ? 'has-error' : ''}`}
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleChange}
        hidden
      />
      {previewUrl ? (
        <div className="image-preview">
          <img src={previewUrl} alt="Preview" />
          <button className="remove-btn" onClick={handleRemove} type="button">✕</button>
        </div>
      ) : (
        <div className="upload-placeholder">
          <span className="upload-icon">📷</span>
          <p>Click or drag to upload image</p>
          {required && <p className="upload-required">* Required</p>}
        </div>
      )}
      {error && <p className="upload-error">{error}</p>}
    </div>
  );
}
