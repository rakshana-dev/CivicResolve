import React from 'react';
import './StatCard.css';

/**
 * Reusable StatCard Component
 * Displays a single key metric with label, icon, and contextual subtext.
 */
function StatCard({ label, value, icon, helpText, color = 'navy' }) {
  // Determine background and text colors based on color prop
  const iconStyles = {
    navy: { bg: 'var(--color-navy-subtle)', color: 'var(--color-navy)' },
    teal: { bg: 'var(--color-teal-light)', color: 'var(--color-teal-dark)' },
    amber: { bg: 'var(--priority-medium-bg)', color: 'var(--priority-medium)' },
    red: { bg: 'var(--priority-high-bg)', color: 'var(--priority-high)' },
    blue: { bg: 'var(--priority-low-bg)', color: 'var(--priority-low)' }
  }[color] || { bg: 'var(--color-bg-subtle)', color: 'var(--color-navy)' };

  return (
    <div className="stat-card">
      <div className="stat-card-header">
        <span className="stat-card-label">{label}</span>
        {icon && (
          <div
            className="stat-card-icon"
            style={{ backgroundColor: iconStyles.bg, color: iconStyles.color }}
          >
            {icon}
          </div>
        )}
      </div>

      <div className="stat-card-value">{value}</div>

      {helpText && <div className="stat-card-help">{helpText}</div>}
    </div>
  );
}

export default StatCard;
