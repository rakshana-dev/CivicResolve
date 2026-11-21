import React from 'react';
import './StatusBadge.css';

/**
 * Reusable StatusBadge Component
 * Displays the current lifecycle status of a complaint with a subtle colored dot.
 */
function StatusBadge({ status = 'Submitted' }) {
  // Normalize string for CSS class name
  const classModifier = status.toLowerCase().replace(/\s+/g, '-');

  return (
    <span className={`status-badge status-badge-${classModifier}`}>
      <span className="status-badge-dot" aria-hidden="true" />
      {status}
    </span>
  );
}

export default StatusBadge;
