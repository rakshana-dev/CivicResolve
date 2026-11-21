import React from 'react';
import './PageHeader.css';

/**
 * Reusable PageHeader Component
 * Provides a standardized header block across all main views.
 */
function PageHeader({ title, subtitle, badge, action }) {
  return (
    <header className="page-header">
      <div className="container page-header-container">
        <div className="page-header-content">
          {badge && <div style={{ marginBottom: '8px' }}>{badge}</div>}
          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
        </div>

        {action && <div className="page-header-actions">{action}</div>}
      </div>
    </header>
  );
}

export default PageHeader;
