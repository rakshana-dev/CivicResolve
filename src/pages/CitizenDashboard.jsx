import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useComplaints } from '../context/ComplaintsContext';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import FilterBar from '../components/FilterBar';
import ComplaintCard from '../components/ComplaintCard';
import EmptyState from '../components/EmptyState';
import './CitizenDashboard.css';

/**
 * CitizenDashboard Page
 * Displays municipal summary cards (Total, Pending, Resolved),
 * live search & status filters, and individual complaint cards with timelines.
 */
function CitizenDashboard() {
  const { complaints, getStats, resetToSample } = useComplaints();

  // Local filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');

  // Compute live summary statistics
  const stats = useMemo(() => getStats(), [getStats]);

  // Filter complaints based on Search term and Status pill
  const filteredComplaints = useMemo(() => {
    return complaints.filter((item) => {
      // 1. Status Filter
      if (selectedStatus !== 'All' && item.status !== selectedStatus) {
        return false;
      }

      // 2. Search Query (matches Title, ID, or Location)
      if (searchTerm.trim() !== '') {
        const query = searchTerm.toLowerCase().trim();
        const matchesTitle = item.title?.toLowerCase().includes(query);
        const matchesId = item.id?.toLowerCase().includes(query);
        const matchesLocation = item.location?.toLowerCase().includes(query);
        const matchesCategory = item.category?.toLowerCase().includes(query);

        return matchesTitle || matchesId || matchesLocation || matchesCategory;
      }

      return true;
    });
  }, [complaints, selectedStatus, searchTerm]);

  return (
    <div className="citizen-dashboard">
      {/* 1. Page Header */}
      <PageHeader
        badge={<span className="badge badge-teal">Citizen Grievance Portal</span>}
        title="Citizen Issue Dashboard"
        subtitle="Track reported municipal problems, inspect resolution timelines, and verify field progress in real time."
        action={
          <Link to="/report" className="btn btn-primary">
            + Report New Issue
          </Link>
        }
      />

      <div className="container">
        {/* 2. Top Summary Metric Cards */}
        <section className="dashboard-stats-grid" aria-label="Dashboard statistics">
          <StatCard
            label="Total Complaints"
            value={stats.total}
            icon="📋"
            color="navy"
            helpText="All recorded citizen submissions"
          />
          <StatCard
            label="Pending Action"
            value={stats.pending}
            icon="⏳"
            color="amber"
            helpText={`${stats.submitted} submitted, ${stats.underReview} under review, ${stats.inProgress} in progress`}
          />
          <StatCard
            label="Resolved Issues"
            value={`${stats.resolved} (${stats.resolutionRate}%)`}
            icon="✅"
            color="teal"
            helpText="Verified municipal resolutions"
          />
        </section>

        {/* 3. Search & Status Filter Bar */}
        <FilterBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedStatus={selectedStatus}
          onStatusChange={setSelectedStatus}
          statusOptions={['All', 'Submitted', 'Under Review', 'In Progress', 'Resolved']}
          totalResults={filteredComplaints.length}
        />

        {/* 4. List Actions Bar */}
        <div className="dashboard-actions-row">
          <h2>Active Issue Reports</h2>
          <button
            type="button"
            className="reset-demo-btn"
            onClick={() => {
              if (window.confirm('Reset complaints list back to initial sample demo data?')) {
                resetToSample();
              }
            }}
            title="Reset data in localStorage back to original sample complaints"
          >
            ↻ Reset Sample Data
          </button>
        </div>

        {/* 5. Complaints List or Empty State */}
        {filteredComplaints.length > 0 ? (
          <div className="complaints-list-section">
            {filteredComplaints.map((complaint) => (
              <ComplaintCard key={complaint.id} complaint={complaint} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon="🔍"
            title="No matching complaints found"
            description={
              searchTerm || selectedStatus !== 'All'
                ? `No issues match your filter "${selectedStatus}" and search "${searchTerm}".`
                : 'No complaints have been recorded yet.'
            }
            action={
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedStatus('All');
                }}
              >
                Clear Search & Filters
              </button>
            }
          />
        )}
      </div>
    </div>
  );
}

export default CitizenDashboard;
