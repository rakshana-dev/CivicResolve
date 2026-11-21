import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useComplaints } from '../context/ComplaintsContext';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import ComplaintTable from '../components/ComplaintTable';
import EmptyState from '../components/EmptyState';
import './AdminDashboard.css';

const CATEGORY_FILTER_OPTIONS = [
  'All',
  'Roads & Infrastructure',
  'Sanitation & Waste',
  'Water Supply',
  'Street Lighting',
  'Drainage & Sewerage',
  'Public Health'
];

const PRIORITY_FILTER_OPTIONS = [
  'All',
  'High',
  'Medium',
  'Low'
];

const STATUS_FILTER_OPTIONS = [
  'All',
  'Submitted',
  'Under Review',
  'In Progress',
  'Resolved'
];

/**
 * AdminDashboard Page
 * Central municipal administration dispatch dashboard.
 * Consumes the SAME shared ComplaintsContext as the Citizen Dashboard.
 */
function AdminDashboard() {
  const { complaints, updateStatus, getStats } = useComplaints();

  // Multi-dimensional filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedPriority, setSelectedPriority] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Temporary feedback toast when status is updated
  const [toastMessage, setToastMessage] = useState('');

  // 1. Calculate live summary metrics
  const stats = useMemo(() => getStats(), [getStats]);

  // 2. Filter complaints based on Search, Status, Priority, and Category
  const filteredComplaints = useMemo(() => {
    return complaints.filter((item) => {
      // Status filter
      if (selectedStatus !== 'All' && item.status !== selectedStatus) {
        return false;
      }

      // Priority filter
      if (selectedPriority !== 'All' && item.priority !== selectedPriority) {
        return false;
      }

      // Category filter
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }

      // Search query (Title, ID, Location, or Department)
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase().trim();
        const matchesTitle = item.title?.toLowerCase().includes(query);
        const matchesId = item.id?.toLowerCase().includes(query);
        const matchesLocation = item.location?.toLowerCase().includes(query);
        const matchesDept = item.department?.toLowerCase().includes(query);

        return matchesTitle || matchesId || matchesLocation || matchesDept;
      }

      return true;
    });
  }, [complaints, selectedStatus, selectedPriority, selectedCategory, searchQuery]);

  // Handle status update and show brief confirmation toast
  const handleStatusUpdate = (complaintId, newStatus, note) => {
    updateStatus(complaintId, newStatus, note);
    setToastMessage(`✓ Successfully updated ${complaintId} status to "${newStatus}"`);

    // Auto-dismiss toast after 3 seconds
    setTimeout(() => {
      setToastMessage('');
    }, 3000);
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedStatus('All');
    setSelectedPriority('All');
    setSelectedCategory('All');
  };

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedStatus !== 'All' ||
    selectedPriority !== 'All' ||
    selectedCategory !== 'All';

  return (
    <div className="admin-dashboard">
      <PageHeader
        badge={<span className="badge badge-navy">Municipal Operations</span>}
        title="Admin Triage & Dispatch Portal"
        subtitle="Review incoming citizen grievances, inspect AI-recommended routing, update field resolution statuses, and dispatch municipal work orders."
        action={
          <Link to="/dashboard" className="btn btn-outline">
            ← Switch to Citizen View
          </Link>
        }
      />

      <div className="container">
        {/* Admin Access & Simulation Notice */}
        <div className="admin-mode-banner" role="status">
          <div className="admin-mode-content">
            <span className="admin-mode-icon">🛡️</span>
            <div>
              <strong>Municipal Administrator Access Active (Simulated Demo Mode)</strong>
              <div>
                Full access granted to update resolution workflows. In production, this view will be protected by official government OAuth2 / Single Sign-On.
              </div>
            </div>
          </div>
          <Link to="/dashboard" className="switch-view-btn">
            Switch View →
          </Link>
        </div>

        {/* Status Update Toast Alert */}
        {toastMessage && (
          <div className="admin-toast-banner" role="alert">
            <span>{toastMessage}</span>
            <button
              type="button"
              onClick={() => setToastMessage('')}
              style={{ background: 'none', border: 'none', color: '#ffffff', cursor: 'pointer', fontSize: '1rem' }}
            >
              ✕
            </button>
          </div>
        )}

        {/* 4 Summary Cards */}
        <section className="admin-stats-grid" aria-label="Admin KPI summary">
          <StatCard
            label="Total Reports"
            value={stats.total}
            icon="📋"
            color="navy"
            helpText="All recorded issues across wards"
          />
          <StatCard
            label="Pending Action"
            value={stats.pending}
            icon="⏳"
            color="amber"
            helpText={`${stats.submitted} new, ${stats.underReview} in review`}
          />
          <StatCard
            label="High Priority Issues"
            value={stats.highPriority}
            icon="🚨"
            color="red"
            helpText="Urgent hazard reports needing immediate dispatch"
          />
          <StatCard
            label="Resolved Cases"
            value={`${stats.resolved} (${stats.resolutionRate}%)`}
            icon="✅"
            color="teal"
            helpText="Verified municipal resolutions"
          />
        </section>

        {/* Multi-Dimensional Filter Bar */}
        <div className="admin-filter-container">
          <div className="admin-filter-row-top">
            <div className="admin-search-wrapper">
              <span className="admin-search-icon" aria-hidden="true">🔍</span>
              <input
                type="text"
                className="admin-search-input"
                placeholder="Search by ID (e.g. CR-1001), keyword, location, or department..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search complaints table"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  style={{ position: 'absolute', right: '12px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)' }}
                >
                  ✕
                </button>
              )}
            </div>

            <div className="admin-filter-row-selects">
              {/* Status Filter */}
              <div className="admin-select-group">
                <label htmlFor="status-filter">Status:</label>
                <select
                  id="status-filter"
                  className="admin-filter-dropdown"
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                >
                  {STATUS_FILTER_OPTIONS.map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>

              {/* Priority Filter */}
              <div className="admin-select-group">
                <label htmlFor="priority-filter">Priority:</label>
                <select
                  id="priority-filter"
                  className="admin-filter-dropdown"
                  value={selectedPriority}
                  onChange={(e) => setSelectedPriority(e.target.value)}
                >
                  {PRIORITY_FILTER_OPTIONS.map((pr) => (
                    <option key={pr} value={pr}>{pr === 'All' ? 'All Priorities' : `${pr} Priority`}</option>
                  ))}
                </select>
              </div>

              {/* Category Filter */}
              <div className="admin-select-group">
                <label htmlFor="category-filter">Category:</label>
                <select
                  id="category-filter"
                  className="admin-filter-dropdown"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  {CATEGORY_FILTER_OPTIONS.map((cat) => (
                    <option key={cat} value={cat}>{cat === 'All' ? 'All Categories' : cat}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="admin-meta-row">
            <div>
              Showing <strong>{filteredComplaints.length}</strong> of <strong>{complaints.length}</strong> total municipal complaints
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                className="admin-clear-filters-btn"
                onClick={handleClearFilters}
              >
                Reset All Filters
              </button>
            )}
          </div>
        </div>

        {/* Complaint Management Table */}
        {filteredComplaints.length > 0 ? (
          <ComplaintTable
            complaints={filteredComplaints}
            onStatusUpdate={handleStatusUpdate}
          />
        ) : (
          <EmptyState
            icon="🔎"
            title="No complaints match these administrative filters"
            description="Try clearing your search terms or expanding the status/priority dropdowns."
            action={
              <button
                type="button"
                className="btn btn-navy"
                onClick={handleClearFilters}
              >
                Reset Filters
              </button>
            }
          />
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
