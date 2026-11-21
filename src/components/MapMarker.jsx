import React from 'react';
import { CATEGORY_COLORS, getComplaintCoordinates } from '../utils/mapCoordinates';
import './MapMarker.css';

/**
 * Reusable MapMarker Component
 * Positions a colour-coded pin on the map canvas and triggers the popup card on click.
 */
function MapMarker({ complaint, isActive, onClick }) {
  if (!complaint) return null;

  const { x, y } = getComplaintCoordinates(complaint);
  const categoryConfig = CATEGORY_COLORS[complaint.category] || CATEGORY_COLORS['General'];
  const priorityClass = `marker-priority-${(complaint.priority || 'Medium').toLowerCase()}`;

  return (
    <button
      type="button"
      className={`map-marker-pin ${isActive ? 'active' : ''}`}
      style={{ left: `${x}%`, top: `${y}%` }}
      onClick={(e) => {
        e.stopPropagation();
        onClick(complaint);
      }}
      aria-label={`Complaint marker ${complaint.id}: ${complaint.title} (${complaint.category})`}
      aria-pressed={isActive}
    >
      <div
        className="marker-circle"
        style={{
          borderColor: categoryConfig.color,
          backgroundColor: isActive ? categoryConfig.bg : '#FFFFFF'
        }}
      >
        <span aria-hidden="true">{categoryConfig.icon}</span>

        {/* Priority Indicator Dot */}
        <span className={`marker-priority-dot ${priorityClass}`} aria-hidden="true" />
      </div>

      {/* Hover Tooltip */}
      <div className="marker-tooltip">
        {complaint.id}: {complaint.title.slice(0, 32)}...
      </div>
    </button>
  );
}

export default MapMarker;
