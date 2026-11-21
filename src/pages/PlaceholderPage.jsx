import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Placeholder component for upcoming stages
 */
function PlaceholderPage({ title, stageNumber, nextDescription }) {
  return (
    <div className="container" style={{ padding: '80px 24px', textAlign: 'center' }}>
      <div
        className="card"
        style={{
          maxWidth: '600px',
          margin: '0 auto',
          padding: '48px 32px',
          textAlign: 'center',
        }}
      >
        <span
          className="badge badge-teal"
          style={{ marginBottom: '16px', fontSize: '0.85rem' }}
        >
          Scheduled for Stage {stageNumber}
        </span>
        <h2 style={{ marginBottom: '16px', color: 'var(--color-navy)' }}>{title}</h2>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '32px' }}>
          {nextDescription}
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <Link to="/" className="btn btn-navy">
            ← Return to Home
          </Link>
          <Link to="/report" className="btn btn-primary">
            Report Issue
          </Link>
        </div>
      </div>
    </div>
  );
}

export default PlaceholderPage;
