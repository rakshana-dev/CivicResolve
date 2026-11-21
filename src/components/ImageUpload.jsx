import React, { useRef, useState } from 'react';
import './ImageUpload.css';

/**
 * Reusable ImageUpload Component
 * Features drag-and-drop, client-side canvas compression to keep files ~30KB-60KB,
 * image preview, and localStorage quota safeguards.
 */
function ImageUpload({ value, onChange, label = 'Attach Photo (Optional)' }) {
  const fileInputRef = useRef(null);
  const [dragActive, setDragActive] = useState(false);
  const [compressing, setCompressing] = useState(false);
  const [imageSizeKb, setImageSizeKb] = useState(null);

  /**
   * Compress and resize image using an HTML5 Canvas to keep base64 string lightweight
   */
  const processAndCompressFile = (file) => {
    if (!file || !file.type.startsWith('image/')) {
      alert('Please select a valid image file (JPG, PNG, or WebP).');
      return;
    }

    setCompressing(true);
    const reader = new FileReader();

    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        // Target maximum width / height of 600px
        const maxDimension = 600;
        let { width, height } = img;

        if (width > height) {
          if (width > maxDimension) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          }
        } else {
          if (height > maxDimension) {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        // Compress as JPEG at 70% quality for optimal size / fidelity balance
        const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.7);
        const approxKb = Math.round((compressedDataUrl.length * 3) / 4 / 1024);

        setImageSizeKb(approxKb);
        setCompressing(false);
        onChange(compressedDataUrl);
      };

      img.src = event.target.result;
    };

    reader.readAsDataURL(file);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) processAndCompressFile(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => {
    setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processAndCompressFile(file);
  };

  const handleRemove = () => {
    onChange('');
    setImageSizeKb(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="image-upload-wrapper">
      <label className="image-upload-label">
        <span>📷</span> {label}
      </label>

      {value ? (
        <div className="image-preview-card">
          <img src={value} alt="Citizen issue preview" className="image-preview-img" />
          <div className="image-preview-info">
            <div className="image-preview-title">Photo attached successfully</div>
            <div className="image-preview-meta">
              ✓ Compressed & optimized {imageSizeKb ? `(~${imageSizeKb} KB)` : ''} for instant upload
            </div>
            <button
              type="button"
              className="image-remove-btn"
              onClick={handleRemove}
            >
              Remove Photo
            </button>
          </div>
        </div>
      ) : (
        <div
          className={`image-dropzone ${dragActive ? 'drag-active' : ''}`}
          onClick={() => fileInputRef.current?.click()}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') fileInputRef.current?.click();
          }}
          aria-label="Upload photo of civic issue"
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="image-hidden-input"
          />
          <div className="image-dropzone-icon" aria-hidden="true">
            {compressing ? '⏳' : '📸'}
          </div>
          <div className="image-dropzone-text">
            {compressing ? 'Optimizing photo...' : 'Click to upload or drag photo here'}
          </div>
          <div className="image-dropzone-hint">
            PNG, JPG, or WebP. Auto-compressed client-side to keep under localStorage quota.
          </div>
        </div>
      )}
    </div>
  );
}

export default ImageUpload;
