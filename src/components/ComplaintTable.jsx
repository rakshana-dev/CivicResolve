import React, { useState } from 'react';
import StatusBadge from './StatusBadge';
import PriorityBadge from './PriorityBadge';
import CategoryTag from './CategoryTag';
import StatusTimeline from './StatusTimeline';
import { formatDate } from '../utils/formatters';
import './ComplaintTable.css';

const STATUS_OPTIONS = [
  'Submitted',
  'Under Review',
  'In Progress',
  'Resolved'
];

/**
 * Reusable ComplaintTable Component
 * Displays the municipal dispatch table with working status update dropdowns
 * and an inspection modal for full citizen report review.
 */
function ComplaintTable({ complaints = [], onStatusUpdate }) {
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  const handleStatusChange = (complaintId, newStatus) => {
    setUpdatingId(complaintId);
    onStatusUpdate(complaintId, newStatus, `Status updated to ${newStatus} by Municipal Administrator`);

    // Clear updating indicator after brief delay
    setTimeout(() => {
      setUpdatingId(null);
    }, 400);
  };

  if (!complaints || complaints.length === 0) {
    return null;
  }

  return (
    <>
      <div className="table-responsive-wrapper">
        <table className="complaint-table" aria-label="Municipal Complaints Table">
          <thead>
            <tr>
              <th scope="col">ID</th>
              <th scope="col">Title & Location</th>
              <th scope="col">Category</th>
              <th scope="col">Priority</th>
              <th scope="col">Department</th>
              <th scope="col">Status</th>
              <th scope="col">Date Filed</th>
              <th scope="col">Municipal Action</th>
            </tr>
          </thead>
          <tbody>
            {complaints.map((item) => (
              <tr key={item.id}>
                {/* 1. ID */}
                <td className="td-id">
                  <span className="table-id-badge">{item.id}</span>
                </td>

                {/* 2. Title & Location */}
                <td className="td-title">
                  <div className="table-complaint-title">{item.title}</div>
                  <div className="table-complaint-loc">
                    <span>📍</span> {item.location}
                  </div>
                </td>

                {/* 3. Category */}
                <td>
                  <CategoryTag category={item.category} />
                </td>

                {/* 4. Priority */}
                <td>
                  <PriorityBadge priority={item.priority} />
                </td>

                {/* 5. Department */}
                <td className="td-department">
                  {item.department || 'Unassigned'}
                </td>

                {/* 6. Status Badge */}
                <td>
                  <StatusBadge status={item.status} />
                </td>

                {/* 7. Date */}
                <td className="td-date">
                  {formatDate(item.createdAt)}
                </td>

                {/* 8. Working Status Action Dropdown */}
                <td>
                  <div className="table-action-cell">
                    <select
                      value={item.status}
                      onChange={(e) => handleStatusChange(item.id, e.target.value)}
                      className="status-select-control"
                      title="Update municipal workflow status"
                      aria-label={`Update status for complaint ${item.id}`}
                      disabled={updatingId === item.id}
                    >
                      {STATUS_OPTIONS.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>

                    <button
                      type="button"
                      className="btn-inspect"
                      onClick={() => setSelectedComplaint(item)}
                      title="Inspect full citizen evidence and history"
                    >
                      Details
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Admin Inspection Modal Drawer */}
      {selectedComplaint && (
        <div
          className="admin-modal-backdrop"
          onClick={() => setSelectedComplaint(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="admin-modal-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="admin-modal-header">
              <h3>
                <span>🛡️</span> Incident Dossier — {selectedComplaint.id}
              </h3>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setSelectedComplaint(null)}
                aria-label="Close details"
              >
                ✕
              </button>
            </div>

            <div className="admin-modal-body">
              {/* Photo Evidence */}
              {selectedComplaint.imageDataUrl && (
                <div>
                  <img
                    src={selectedComplaint.imageDataUrl}
                    alt="Citizen photo proof"
                    className="admin-modal-img"
                  />
                </div>
              )}

              {/* Badges row */}
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                <CategoryTag category={selectedComplaint.category} />
                <PriorityBadge priority={selectedComplaint.priority} />
                <StatusBadge status={selectedComplaint.status} />
              </div>

              {/* Title & Location */}
              <div>
                <h4 style={{ fontSize: '1.2rem', color: 'var(--color-navy)', marginBottom: '4px' }}>
                  {selectedComplaint.title}
                </h4>
                <div style={{ color: 'var(--color-teal-dark)', fontWeight: 500, fontSize: '0.9rem' }}>
                  📍 {selectedComplaint.location}
                </div>
              </div>

              {/* 4-Step Progress */}
              <div style={{ backgroundColor: 'var(--color-bg-subtle)', padding: '10px', borderRadius: '8px' }}>
                <StatusTimeline currentStatus={selectedComplaint.status} />
              </div>

              {/* Citizen Description */}
              <div className="modal-detail-box">
                <strong>Citizen Report Description</strong>
                <p style={{ margin: 0, color: 'var(--color-text-secondary)' }}>
                  {selectedComplaint.description}
                </p>
              </div>

              {/* Department & Triage Analysis */}
              <div className="modal-detail-box">
                <strong>Municipal Department Routing</strong>
                <p style={{ margin: 0, fontWeight: 600, color: 'var(--color-navy)' }}>
                  {selectedComplaint.department}
                </p>
                <div style={{ marginTop: '6px', fontSize: '0.84rem', color: 'var(--color-text-secondary)' }}>
                  {selectedComplaint.explanation}
                </div>
              </div>

              {/* Activity Log */}
              {selectedComplaint.statusHistory && selectedComplaint.statusHistory.length > 0 && (
                <div className="modal-detail-box">
                  <strong>Activity & Dispatch Log</strong>
                  <ul style={{ listStyle: 'none', padding: 0, margin: '8px 0 0 0', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {selectedComplaint.statusHistory.map((hist, idx) => (
                      <li key={idx} style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                        ✓ <strong>{hist.status}</strong>: {hist.note} ({formatDate(hist.timestamp)})
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="admin-modal-footer">
              <button
                type="button"
                className="btn btn-navy"
                onClick={() => setSelectedComplaint(null)}
              >
                Close Dossier
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ComplaintTable;
