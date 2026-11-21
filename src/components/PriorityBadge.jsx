import React from 'react';
import './PriorityBadge.css';

/**
 * Reusable PriorityBadge Component
 * Displays priority level (Low, Medium, High) with muted, accessible styling.
 */
function PriorityBadge({ priority = 'Medium' }) {
  const normalized = (priority || 'Medium').toLowerCase();

  const labels = {
    low: 'Low Priority',
    medium: 'Medium Priority',
    high: 'High Priority'
  };

  return (
    <span className={`priority-badge priority-badge-${normalized}`}>
      {priority === 'High' && <span>⚠️</span>}
      {labels[normalized] || `${priority} Priority`}
    </span>
  );
}

export default PriorityBadge;
