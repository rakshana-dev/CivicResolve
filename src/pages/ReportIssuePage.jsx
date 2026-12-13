import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import FormField from '../components/FormField';
import ImageUpload from '../components/ImageUpload';
import './ReportIssuePage.css';

const CATEGORY_OPTIONS = [
  { value: 'Roads & Infrastructure', label: '🛣️ Roads & Infrastructure (Potholes, footpaths, dividers)' },
  { value: 'Sanitation & Waste', label: '🗑️ Sanitation & Waste (Garbage dumps, overflowing bins)' },
  { value: 'Water Supply', label: '💧 Water Supply (Pipeline burst, low pressure, dirty water)' },
  { value: 'Street Lighting', label: '💡 Street Lighting (Broken lamps, dark streets, loose wires)' },
  { value: 'Drainage & Sewerage', label: '🌊 Drainage & Sewerage (Clogged drains, waterlogging)' },
  { value: 'Public Health', label: '🏥 Public Health (Stagnant water, vector concerns)' }
];

/**
 * ReportIssuePage
 * Allows citizens to record a civic issue with photo, title, location, description,
 * and category, then triggers AI Triage analysis.
 */
function ReportIssuePage() {
  const navigate = useNavigate();
  const routeLocation = useLocation();

  // If returning from the AI Analysis page to "Edit details", pre-populate form state
  const initialData = routeLocation.state?.formData || {
    title: '',
    description: '',
    location: '',
    lat: null,
    lng: null,
    category: 'Roads & Infrastructure',
    imageDataUrl: ''
  };

  const [formData, setFormData] = useState(initialData);
  const [errors, setErrors] = useState({});
  const [gpsStatus, setGpsStatus] = useState('');

  const handleCaptureGps = () => {
    if (!navigator.geolocation) {
      setGpsStatus('Geolocation is not supported by your browser.');
      return;
    }
    setGpsStatus('Detecting GPS coordinates...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = Number(pos.coords.latitude.toFixed(6));
        const lng = Number(pos.coords.longitude.toFixed(6));
        setFormData((prev) => ({ ...prev, lat, lng }));
        setGpsStatus(`GPS pinned: ${lat}, ${lng}`);
      },
      () => {
        setGpsStatus('Unable to access GPS. You can still submit with a street address.');
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error for that field if present
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleImageChange = (dataUrl) => {
    setFormData((prev) => ({ ...prev, imageDataUrl: dataUrl }));
  };

  // Form validation before proceeding to AI triage
  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Please enter a short headline for the issue.';
    } else if (formData.title.trim().length < 5) {
      newErrors.title = 'Headline should be at least 5 characters.';
    }

    if (!formData.location.trim()) {
      newErrors.location = 'Please specify the street address or nearby landmark.';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Please describe the problem to help AI assess urgency.';
    } else if (formData.description.trim().length < 15) {
      newErrors.description = 'Please provide a little more detail (at least 15 characters).';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      // Scroll to top of card if validation errors exist
      window.scrollTo({ top: 120, behavior: 'smooth' });
      return;
    }

    // Navigate to AI Analysis page, passing the form data in router state
    navigate('/analysis', { state: { formData } });
  };

  return (
    <div className="report-issue-page">
      <PageHeader
        badge={<span className="badge badge-teal">Step 1 of 2</span>}
        title="Report a Civic Issue"
        subtitle="Submit problems in your neighbourhood. Our AI will analyze the report, assign urgency, and route it to the concerned municipal authority."
      />

      <div className="container report-form-container">
        <form onSubmit={handleSubmit} className="report-card" noValidate>
          <div className="form-guidelines-box">
            💡 <strong>Tip for Fast Resolution:</strong> Mention specific landmarks (e.g. <em>"Opposite Metro Gate 2"</em>) and describe visible hazards so the AI accurately assigns priority.
          </div>

          <h2 className="report-section-title">
            <span>📝</span> Issue Information
          </h2>

          {/* Title */}
          <FormField
            id="title"
            label="Issue Headline"
            placeholder="e.g. Dangerous 2-foot pothole on main road"
            value={formData.title}
            onChange={handleChange}
            required
            error={errors.title}
            helpText="Keep it short and descriptive."
          />

          {/* Location */}
          <FormField
            id="location"
            label="Street Location / Landmark"
            placeholder="e.g. 5th Main & 100ft Road Junction, Indiranagar"
            value={formData.location}
            onChange={handleChange}
            required
            error={errors.location}
            helpText="Include street name, ward, or notable landmark."
          />

          <div className="gps-capture-row">
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={handleCaptureGps}
            >
              📍 {typeof formData.lat === 'number' ? 'Update GPS Pin' : 'Pin My GPS Location (Optional)'}
            </button>
            {typeof formData.lat === 'number' && typeof formData.lng === 'number' && (
              <button
                type="button"
                className="gps-clear-btn"
                onClick={() => {
                  setFormData((prev) => ({ ...prev, lat: null, lng: null }));
                  setGpsStatus('');
                }}
              >
                Clear GPS
              </button>
            )}
            {gpsStatus && <span className="gps-status-text">{gpsStatus}</span>}
          </div>

          {/* Category Dropdown */}
          <FormField
            id="category"
            label="Initial Category"
            type="select"
            value={formData.category}
            onChange={handleChange}
            options={CATEGORY_OPTIONS}
            required
            helpText="Select what best describes the problem. AI will verify this."
          />

          {/* Description */}
          <FormField
            id="description"
            label="Detailed Description"
            type="textarea"
            rows={4}
            placeholder="Describe the severity, when it started, and whether it poses an immediate hazard to pedestrians or vehicles..."
            value={formData.description}
            onChange={handleChange}
            required
            error={errors.description}
            helpText="Minimum 15 characters. Rich descriptions improve AI triage accuracy."
          />

          <h2 className="report-section-title" style={{ marginTop: '32px' }}>
            <span>📸</span> Photo Evidence
          </h2>

          {/* Image Upload with Client-Side Compression & Preview */}
          <ImageUpload
            value={formData.imageDataUrl}
            onChange={handleImageChange}
            label="Attach Photo Proof"
          />

          {/* Form Actions */}
          <div className="report-form-actions">
            <Link to="/dashboard" className="btn btn-outline">
              Cancel
            </Link>
            <button type="submit" className="btn-ai-analyse">
              <span className="ai-sparkle-icon">✦</span>
              Analyse with AI →
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ReportIssuePage;
