import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useComplaints } from '../context/ComplaintsContext';
import { analyzeCivicReport } from '../services/aiService';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import PriorityBadge from '../components/PriorityBadge';
import CategoryTag from '../components/CategoryTag';
import './AIAnalysisPage.css';

/**
 * AIAnalysisPage
 * Displays automated AI triage results (Department, Priority, Impact, Explanation),
 * confidence score indicator, duplicate warning hint, and explicit demo transparency disclosure.
 */
function AIAnalysisPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { complaints, addComplaint } = useComplaints();

  const formData = location.state?.formData;

  const [loading, setLoading] = useState(true);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // If the user arrived here directly without form data, redirect to report form
  useEffect(() => {
    if (!formData) {
      navigate('/report', { replace: true });
      return;
    }

    let isMounted = true;
    setLoading(true);

    analyzeCivicReport(formData, complaints)
      .then((result) => {
        if (isMounted) {
          setAnalysisResult(result);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error('[AIAnalysisPage] Triage error:', err);
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [formData, complaints, navigate]);

  if (!formData) return null;

  // Handle final submission: Save to ComplaintsContext and redirect to Citizen Dashboard
  const handleConfirmAndSubmit = () => {
    if (!analysisResult) return;
    setSubmitting(true);

    const completeComplaint = {
      title: formData.title,
      description: formData.description,
      location: formData.location,
      lat: typeof formData.lat === 'number' ? formData.lat : null,
      lng: typeof formData.lng === 'number' ? formData.lng : null,
      category: analysisResult.category,
      imageDataUrl: formData.imageDataUrl || null,
      priority: analysisResult.priority,
      department: analysisResult.department,
      impact: analysisResult.impact,
      explanation: analysisResult.explanation,
      aiSource: analysisResult.aiSource || 'demo-rule-based'
    };

    // Save into global context and browser localStorage
    addComplaint(completeComplaint);

    // Navigate to citizen dashboard
    navigate('/dashboard');
  };

  // Handle return to edit form with previous data preserved
  const handleEditDetails = () => {
    navigate('/report', { state: { formData } });
  };

  return (
    <div className="ai-analysis-page">
      <PageHeader
        badge={<span className="badge badge-teal">Step 2 of 2</span>}
        title="AI Triage & Review"
        subtitle="Review automated classification, assessed priority, and recommended department routing before saving."
      />

      <div className="container analysis-container">
        {/* Required Hackathon AI Transparency Disclosure */}
        <div className="demo-disclosure-banner" role="status">
          <span style={{ fontSize: '1.25rem' }}>ℹ️</span>
          <div>
            <strong>Demo analysis – rule-based, not a live Gemini response.</strong>
            <div>
              Simulated using offline keyword diagnostics in <code>src/services/demoAnalyser.js</code>. Ready to connect to Google Gemini 2.5 in <code>src/services/aiService.js</code>.
            </div>
          </div>
        </div>

        {loading ? (
          <div className="analysis-loading-card">
            <div className="ai-loading-spinner" aria-hidden="true" />
            <h2>Analysing Civic Report...</h2>
            <p>
              Classifying category, determining public impact, assessing hazard priority, and checking for duplicates.
            </p>
          </div>
        ) : analysisResult ? (
          <div className="analysis-card">
            {/* Header: Title, Category & Priority */}
            <div className="analysis-header-row">
              <div className="analysis-title-group">
                <div className="analysis-header-left">
                  <CategoryTag category={analysisResult.category} />
                  <PriorityBadge priority={analysisResult.priority} />
                </div>
                <h2>{formData.title}</h2>
                <div className="analysis-location">
                  <span>📍</span> {formData.location}
                </div>
              </div>

              <StatusBadge status="Submitted" />
            </div>

            {/* Confidence Indicator Card */}
            <div className="confidence-card">
              <div className="confidence-info">
                <span className="confidence-label">AI Diagnostic Confidence</span>
                <span className="confidence-reason">
                  {analysisResult.confidence?.reason || 'Calculated based on municipal keyword density.'}
                </span>
              </div>
              <div className="confidence-meter">
                <span
                  className={`confidence-score-badge confidence-${(
                    analysisResult.confidence?.level || 'Medium'
                  ).toLowerCase()}`}
                >
                  {analysisResult.confidence?.level} Confidence ({analysisResult.confidence?.score}%)
                </span>
              </div>
            </div>

            {/* Possible Duplicate Hint Warning (if detected) */}
            {analysisResult.duplicateHint?.hasDuplicate && (
              <div className="duplicate-alert-box" role="alert">
                <span className="duplicate-alert-icon">⚠️</span>
                <div className="duplicate-alert-content">
                  <h4>Possible Duplicate Complaint Detected</h4>
                  <p>{analysisResult.duplicateHint.reason}</p>
                  <small style={{ color: '#92400E', display: 'block', marginTop: '6px' }}>
                    You can still submit; municipal dispatchers will group reports for the same incident.
                  </small>
                </div>
              </div>
            )}

            {/* Structured Triage Details Grid */}
            <div className="analysis-details-grid">
              <div className="analysis-detail-item">
                <div className="analysis-item-label">
                  <span>🏢</span> Recommended Department
                </div>
                <div className="analysis-item-value">{analysisResult.department}</div>
              </div>

              <div className="analysis-detail-item">
                <div className="analysis-item-label">
                  <span>🚨</span> Assessed Public Impact
                </div>
                <div className="analysis-item-value">{analysisResult.impact}</div>
              </div>

              <div className="analysis-detail-item full-width">
                <div className="analysis-item-label">
                  <span>🧠</span> Triage Explanation & Reasoning
                </div>
                <div className="analysis-item-value">{analysisResult.explanation}</div>
              </div>

              {formData.description && (
                <div className="analysis-detail-item full-width">
                  <div className="analysis-item-label">
                    <span>📄</span> Original Citizen Description
                  </div>
                  <div className="analysis-item-value" style={{ color: 'var(--color-text-secondary)' }}>
                    "{formData.description}"
                  </div>
                </div>
              )}
            </div>

            {/* Photo Preview if attached */}
            {formData.imageDataUrl && (
              <div className="analysis-image-preview">
                <img
                  src={formData.imageDataUrl}
                  alt="Citizen report proof"
                  className="analysis-thumb-img"
                />
                <div>
                  <strong>Attached Photo Proof</strong>
                  <div style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
                    Included in municipal work order dispatch.
                  </div>
                </div>
              </div>
            )}

            {/* Bottom Actions: Edit details vs Confirm & Submit */}
            <div className="analysis-actions-row">
              <button
                type="button"
                className="btn btn-outline"
                onClick={handleEditDetails}
                disabled={submitting}
              >
                ← Edit Details
              </button>

              <button
                type="button"
                className="btn btn-primary btn-lg"
                onClick={handleConfirmAndSubmit}
                disabled={submitting}
              >
                {submitting ? 'Saving to Municipal Records...' : '✓ Confirm & Submit Complaint'}
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default AIAnalysisPage;
