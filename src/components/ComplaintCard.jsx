import React, { useState } from 'react';
import StatusBadge from './StatusBadge';
import PriorityBadge from './PriorityBadge';
import CategoryTag from './CategoryTag';
import StatusTimeline from './StatusTimeline';
import { formatDate } from '../utils/formatters';
import './ComplaintCard.css';

/**
 * Reusable ComplaintCard Component
 * Displays complete complaint summary: ID, title, category, location, status badge,
 * priority badge, date, small 4-step status timeline, and expandable investigation details.
 */
function ComplaintCard({ complaint }) {
  const [expanded, setExpanded] = useState(false);

  if (!complaint) return null;

  return (
    <article className="complaint-card" aria-label={`Complaint ${complaint.id}: ${complaint.title}`}>
      {/* 1. Header Meta: ID, Category, Priority, Date */}
      <div className="complaint-card-header">
        <div className="complaint-header-left">
          <span className="complaint-id-badge">{complaint.id}</span>
          <CategoryTag category={complaint.category} />
          <PriorityBadge priority={complaint.priority} />
        </div>
        <div className="complaint-date">
          📅 {formatDate(complaint.createdAt)}
        </div>
      </div>

      {/* 2. Main Content Body */}
      <div className="complaint-card-body">
        {complaint.imageDataUrl && (
          <img
            src={complaint.imageDataUrl}
            alt={`Citizen photo for ${complaint.title}`}
            className="complaint-image-thumb"
            loading="lazy"
          />
        )}
        <div className="complaint-main-info">
          <h3 className="complaint-title">{complaint.title}</h3>
          <div className="complaint-location">
            <span>📍</span> {complaint.location}
          </div>
          <p className="complaint-desc">{complaint.description}</p>
        </div>
      </div>

      {/* 3. Status Progression Timeline */}
      <div className="complaint-timeline-wrapper">
        <StatusTimeline currentStatus={complaint.status} />
      </div>

      {/* 4. Footer & Expandable Action */}
      <div className="complaint-card-footer">
        <StatusBadge status={complaint.status} />

        <button
          type="button"
          className="toggle-details-btn"
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
        >
          {expanded ? '▲ Hide Details' : '▼ View AI Triage & History'}
        </button>
      </div>

      {/* 5. Expandable Investigation & History Details */}
      {expanded && (
        <div className="complaint-expanded-details">
          <div className="detail-row">
            <span className="detail-label">Assigned Department</span>
            <span className="detail-value">{complaint.department || 'Under Department Assessment'}</span>
          </div>

          <div className="detail-row">
            <span className="detail-label">Public Impact Assessment</span>
            <span className="detail-value">{complaint.impact || 'Standard public impact.'}</span>
          </div>

          <div className="detail-row">
            <span className="detail-label">AI Triage Explanation</span>
            <span className="detail-value">
              {complaint.explanation}
              <small style={{ display: 'block', color: 'var(--color-text-muted)', marginTop: '2px' }}>
                (Source: {complaint.aiSource || 'demo-rule-based'})
              </small>
            </span>
          </div>

          {complaint.statusHistory && complaint.statusHistory.length > 0 && (
            <div className="detail-row">
              <span className="detail-label">Resolution Activity Log</span>
              <ul className="history-log">
                {complaint.statusHistory.map((hist, index) => (
                  <li key={index} className="history-entry">
                    <span className="history-dot" aria-hidden="true" />
                    <strong>{hist.status}</strong> — {hist.note}
                    <span style={{ color: 'var(--color-text-muted)', marginLeft: 'auto', fontSize: '0.75rem' }}>
                      {formatDate(hist.timestamp)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </article>
  );
}

export default ComplaintCard;
