import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useComplaints } from '../context/ComplaintsContext';
import { CATEGORY_COLORS, getComplaintCoordinates } from '../utils/mapCoordinates';
import PageHeader from '../components/PageHeader';
import MapMarker from '../components/MapMarker';
import StatusBadge from '../components/StatusBadge';
import PriorityBadge from '../components/PriorityBadge';
import CategoryTag from '../components/CategoryTag';
import StatusTimeline from '../components/StatusTimeline';
import { formatDate } from '../utils/formatters';
import './CommunityMapPage.css';

const CATEGORY_FILTERS = [
  'All',
  'Roads & Infrastructure',
  'Sanitation & Waste',
  'Water Supply',
  'Street Lighting',
  'Drainage & Sewerage',
  'Public Health'
];

/**
 * CommunityMapPage
 * Displays an interactive city ward grid featuring colour-coded complaint pins,
 * dynamic category filtering, and interactive issue popups.
 * Consumes the exact same shared ComplaintsContext as the rest of the application.
 */
function CommunityMapPage() {
  const { complaints } = useComplaints();

  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedComplaint, setSelectedComplaint] = useState(null);

  // Filter complaints based on active category
  const visibleComplaints = useMemo(() => {
    if (activeCategory === 'All') return complaints;
    return complaints.filter((c) => c.category === activeCategory);
  }, [complaints, activeCategory]);

  return (
    <div className="community-map-page">
      <PageHeader
        badge={<span className="badge badge-teal">Geographic GIS View</span>}
        title="Community Civic Map"
        subtitle="Explore civic issues reported across city municipal wards. Filter by department category and inspect live resolution progress on the map."
        action={
          <Link to="/report" className="btn btn-primary">
            + Report Issue Here
          </Link>
        }
      />

      <div className="container">
        {/* Category Filter Controls */}
        <div className="map-controls-card">
          <div className="map-filter-group" role="tablist" aria-label="Filter markers by category">
            {CATEGORY_FILTERS.map((cat) => {
              const config = CATEGORY_COLORS[cat] || {};
              const count =
                cat === 'All'
                  ? complaints.length
                  : complaints.filter((c) => c.category === cat).length;

              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  className={`map-filter-btn ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => {
                    setActiveCategory(cat);
                    setSelectedComplaint(null); // Reset popup on filter change
                  }}
                >
                  {config.icon && <span>{config.icon}</span>}
                  <span>{cat === 'All' ? 'All Issues' : cat}</span>
                  <span style={{ opacity: 0.75, fontSize: '0.75rem' }}>({count})</span>
                </button>
              );
            })}
          </div>

          <div className="map-stats-counter">
            Plotting <strong>{visibleComplaints.length}</strong> active markers across 9 wards
          </div>
        </div>

        {/* Styled Vector City Map Canvas */}
        <div
          className="map-canvas-container"
          onClick={() => setSelectedComplaint(null)} // Clicking canvas dismisses active popup
          aria-label="City Ward Map Canvas"
        >
          {/* Compass & Municipal Ward Watermark */}
          <div className="map-watermark">
            <span className="pulse-dot" />
            <span>METROPOLITAN MUNICIPAL WARD GRID</span>
          </div>

          <div className="map-compass" title="North orientation">
            N ↑
          </div>

          {/* SVG Urban Grid: Roads, River Basin, Ward Sectors */}
          <svg className="map-svg-grid" viewBox="0 0 1000 600" preserveAspectRatio="none">
            {/* Background tint */}
            <rect width="1000" height="600" fill="#F8FAFC" />

            {/* Simulated River / Waterway Basin */}
            <path
              d="M 0 450 Q 250 380 500 480 T 1000 420 L 1000 490 Q 750 560 500 540 T 0 520 Z"
              fill="#E0F2FE"
              opacity="0.75"
            />
            <text x="520" y="515" fill="#0284C7" fontSize="13" fontWeight="600" letterSpacing="1">
              MUNICIPAL WATER BASIN & RESERVOIR
            </text>

            {/* Ward Boundary Dashed Grid Lines */}
            <line x1="333" y1="0" x2="333" y2="600" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="6 6" />
            <line x1="666" y1="0" x2="666" y2="600" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="6 6" />
            <line x1="0" y1="200" x2="1000" y2="200" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="6 6" />
            <line x1="0" y1="400" x2="1000" y2="400" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="6 6" />

            {/* Arterial Highways & Main Roads */}
            <line x1="0" y1="300" x2="1000" y2="300" stroke="#FFFFFF" strokeWidth="12" />
            <line x1="0" y1="300" x2="1000" y2="300" stroke="#E2E8F0" strokeWidth="8" />

            <line x1="500" y1="0" x2="500" y2="600" stroke="#FFFFFF" strokeWidth="12" />
            <line x1="500" y1="0" x2="500" y2="600" stroke="#E2E8F0" strokeWidth="8" />

            {/* Diagonal Ring Road Corridor */}
            <path d="M 100 0 L 900 600" stroke="#FFFFFF" strokeWidth="10" />
            <path d="M 100 0 L 900 600" stroke="#E2E8F0" strokeWidth="6" />

            {/* Elevated Metro Line Path */}
            <path
              d="M 50 150 L 450 150 L 550 250 L 950 250"
              stroke="#0B1F3A"
              strokeWidth="3.5"
              strokeDasharray="8 4"
              opacity="0.3"
            />

            {/* Ward Landmark Labels */}
            <text x="40" y="50" fill="#94A3B8" fontSize="12" fontWeight="700">WARD 1: NORTH SUBURBS</text>
            <text x="360" y="50" fill="#94A3B8" fontSize="12" fontWeight="700">WARD 2: LAJPAT MARKET</text>
            <text x="700" y="50" fill="#94A3B8" fontSize="12" fontWeight="700">WARD 3: SECTOR 18 COMMERCIAL</text>

            <text x="40" y="240" fill="#94A3B8" fontSize="12" fontWeight="700">WARD 4: INDIRANAGAR</text>
            <text x="360" y="240" fill="#0B1F3A" fontSize="13" fontWeight="800">WARD 5: CENTRAL METRO HUB</text>
            <text x="700" y="240" fill="#94A3B8" fontSize="12" fontWeight="700">WARD 6: SALT LAKE TECH PARK</text>

            <text x="40" y="430" fill="#94A3B8" fontSize="12" fontWeight="700">WARD 7: ANNA NAGAR WEST</text>
            <text x="360" y="430" fill="#94A3B8" fontSize="12" fontWeight="700">WARD 8: BANJARA HILLS</text>
            <text x="700" y="430" fill="#94A3B8" fontSize="12" fontWeight="700">WARD 9: RIVERFRONT RESIDENTIAL</text>
          </svg>

          {/* Render Positioned Map Markers */}
          {visibleComplaints.map((complaint) => (
            <MapMarker
              key={complaint.id}
              complaint={complaint}
              isActive={selectedComplaint?.id === complaint.id}
              onClick={(item) => setSelectedComplaint(item)}
            />
          ))}

          {/* Interactive Marker Popup Card */}
          {selectedComplaint && (
            <div
              className="marker-popup-card"
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside card
              role="dialog"
              aria-label={`Details for ${selectedComplaint.id}`}
            >
              <div className="popup-header">
                <div className="popup-header-tags">
                  <span className="badge badge-navy">{selectedComplaint.id}</span>
                  <CategoryTag category={selectedComplaint.category} />
                  <PriorityBadge priority={selectedComplaint.priority} />
                </div>
                <button
                  type="button"
                  className="popup-close-btn"
                  onClick={() => setSelectedComplaint(null)}
                  aria-label="Close popup"
                >
                  ✕
                </button>
              </div>

              <h4 className="popup-title">{selectedComplaint.title}</h4>

              <div className="popup-location">
                <span>📍</span> {selectedComplaint.location}
              </div>

              {/* Status and Mini Timeline */}
              <div style={{ backgroundColor: 'var(--color-bg-subtle)', padding: '6px 10px', borderRadius: '6px' }}>
                <StatusTimeline currentStatus={selectedComplaint.status} />
              </div>

              <div className="popup-footer-row">
                <StatusBadge status={selectedComplaint.status} />
                <Link to="/dashboard" className="popup-dashboard-link">
                  View in Dashboard →
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Map Legend */}
        <div className="map-legend-card">
          <div className="legend-title">Category Marker Legend</div>
          <div className="legend-items">
            {Object.entries(CATEGORY_COLORS).map(([name, config]) => (
              <div key={name} className="legend-item">
                <span
                  className="legend-badge-dot"
                  style={{ backgroundColor: config.color }}
                  aria-hidden="true"
                />
                <span>{config.icon} {name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Lightweight Architecture & Roadmap Note */}
        <div className="map-architecture-note">
          ℹ️ <strong>Beginner-Friendly Map Architecture:</strong> This view utilizes a high-performance vector SVG canvas with percentage coordinates, requiring <strong>0 external GIS dependencies</strong> and preserving the strict <strong>&lt; 10 MB hackathon package limit</strong>. In production Phase 2, this can be seamlessly swapped with <code>Leaflet + OpenStreetMap</code> using the exact same coordinate mapping.
        </div>
      </div>
    </div>
  );
}

export default CommunityMapPage;
