import React from 'react';
import './FilterBar.css';

/**
 * Reusable FilterBar Component
 * Provides a live search box (matching Title or ID) and quick status filter pills.
 */
function FilterBar({
  searchTerm,
  onSearchChange,
  selectedStatus,
  onStatusChange,
  statusOptions = ['All', 'Submitted', 'Under Review', 'In Progress', 'Resolved'],
  totalResults
}) {
  return (
    <div className="filter-bar">
      {/* Search Input for Title or ID */}
      <div className="filter-search-group">
        <span className="search-icon" aria-hidden="true">🔍</span>
        <input
          type="text"
          className="filter-search-input"
          placeholder="Search complaints by title, ID (e.g. CR-1001) or location..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search complaints"
        />
        {searchTerm && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            style={{
              position: 'absolute',
              right: '12px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--color-text-muted)',
              fontSize: '1rem'
            }}
            title="Clear search"
          >
            ✕
          </button>
        )}
      </div>

      {/* Status Filter Pills */}
      <div className="filter-pills" role="radiogroup" aria-label="Filter complaints by status">
        {statusOptions.map((status) => (
          <button
            key={status}
            type="button"
            role="radio"
            aria-checked={selectedStatus === status}
            className={`filter-pill ${selectedStatus === status ? 'active' : ''}`}
            onClick={() => onStatusChange(status)}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Match count display */}
      {typeof totalResults === 'number' && (
        <div className="filter-meta">
          Showing <strong>{totalResults}</strong> {totalResults === 1 ? 'issue' : 'issues'}
        </div>
      )}
    </div>
  );
}

export default FilterBar;
