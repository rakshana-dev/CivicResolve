import React from 'react';
import './EmptyState.css';

/**
 * Reusable EmptyState Component
 * Displays friendly messaging when search results are empty or no records exist.
 */
function EmptyState({
  icon = '🔍',
  title = 'No complaints found',
  description = 'Try adjusting your search query or switching the status filter.',
  action
}) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon" aria-hidden="true">{icon}</div>
      <h3 className="empty-state-title">{title}</h3>
      <p className="empty-state-desc">{description}</p>
      {action && <div className="empty-state-actions">{action}</div>}
    </div>
  );
}

export default EmptyState;
