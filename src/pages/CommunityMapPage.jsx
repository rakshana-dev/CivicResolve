import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  APIProvider,
  Map,
  Marker,
  InfoWindow,
  useMap,
  useApiIsLoaded
} from '@vis.gl/react-google-maps';
import { useComplaints } from '../context/ComplaintsContext';
import {
  CATEGORY_COLORS,
  DEFAULT_MAP_CENTER,
  DEFAULT_MAP_ZOOM,
  STATUS_PIN_COLORS,
  getComplaintGeoCoordinates
} from '../utils/mapCoordinates';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import PriorityBadge from '../components/PriorityBadge';
import CategoryTag from '../components/CategoryTag';
import StatusTimeline from '../components/StatusTimeline';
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
 * Build a crisp SVG pin data URL for a complaint marker based on category and active state.
 */
function createMarkerIcon(category, status, isActive) {
  const catColor = (CATEGORY_COLORS[category] || CATEGORY_COLORS['General']).color;
  const statusRing = STATUS_PIN_COLORS[status] || '#64748B';
  const scale = isActive ? 1.2 : 1;
  const width = Math.round(34 * scale);
  const height = Math.round(44 * scale);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 34 44">
    <path d="M17 2C8.716 2 2 8.716 2 17c0 10.5 15 25 15 25s15-14.5 15-25C32 8.716 25.284 2 17 2z" fill="${catColor}" stroke="${isActive ? '#0B1F3A' : '#FFFFFF'}" stroke-width="${isActive ? '3' : '2.2'}"/>
    <circle cx="17" cy="16" r="7" fill="#FFFFFF"/>
    <circle cx="17" cy="16" r="4" fill="${statusRing}"/>
  </svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

/**
 * Inner map view component that has access to the Google Map instance via useMap().
 */
function CivicGoogleMapView({
  mappedComplaints,
  selectedComplaint,
  onSelectComplaint,
  searchTarget,
  fitBoundsTrigger
}) {
  const map = useMap();
  const isLoaded = useApiIsLoaded();

  // Fit bounds to visible complaints when filter changes or reset is requested
  useEffect(() => {
    if (!map || !isLoaded || typeof window.google === 'undefined') return;
    if (mappedComplaints.length === 0) {
      map.panTo(DEFAULT_MAP_CENTER);
      map.setZoom(DEFAULT_MAP_ZOOM);
      return;
    }

    if (mappedComplaints.length === 1) {
      map.panTo(mappedComplaints[0].coords);
      map.setZoom(14);
      return;
    }

    const bounds = new window.google.maps.LatLngBounds();
    mappedComplaints.forEach((item) => {
      bounds.extend(item.coords);
    });
    map.fitBounds(bounds, { top: 50, right: 50, bottom: 50, left: 50 });
  }, [map, isLoaded, mappedComplaints, fitBoundsTrigger]);

  // Pan to searched location when searchTarget changes
  useEffect(() => {
    if (!map || !searchTarget) return;
    map.panTo(searchTarget.coords);
    map.setZoom(searchTarget.zoom || 13);
  }, [map, searchTarget]);

  const handleMarkerClick = useCallback(
    (item) => {
      onSelectComplaint(item);
      if (map && item.coords) {
        map.panTo(item.coords);
      }
    },
    [map, onSelectComplaint]
  );

  return (
    <>
      {!isLoaded && (
        <div className="map-state-overlay" role="status" aria-live="polite">
          <div className="map-spinner" aria-hidden="true" />
          <p>Loading interactive Google Map...</p>
        </div>
      )}

      <Map
        defaultCenter={DEFAULT_MAP_CENTER}
        defaultZoom={DEFAULT_MAP_ZOOM}
        gestureHandling="greedy"
        disableDefaultUI={false}
        mapTypeControl={false}
        streetViewControl={false}
        fullscreenControl={true}
        zoomControl={true}
        onClick={() => onSelectComplaint(null)}
        style={{ width: '100%', height: '100%' }}
      >
        {mappedComplaints.map((item) => {
          const isActive = selectedComplaint?.id === item.id;
          return (
            <Marker
              key={item.id}
              position={item.coords}
              title={`${item.id}: ${item.title}`}
              icon={createMarkerIcon(item.category, item.status, isActive)}
              onClick={() => handleMarkerClick(item)}
              zIndex={isActive ? 999 : 1}
            />
          );
        })}

        {selectedComplaint && selectedComplaint.coords && (
          <InfoWindow
            position={selectedComplaint.coords}
            onCloseClick={() => onSelectComplaint(null)}
            maxWidth={340}
          >
            <div className="gmap-infowindow">
              <div className="popup-header-tags">
                <span className="badge badge-navy">{selectedComplaint.id}</span>
                <CategoryTag category={selectedComplaint.category} />
                <PriorityBadge priority={selectedComplaint.priority} />
              </div>

              <h4 className="popup-title">{selectedComplaint.title}</h4>

              <div className="popup-location">
                <span aria-hidden="true">📍</span>
                <span>{selectedComplaint.location}</span>
              </div>

              <div className="gmap-timeline-box">
                <StatusTimeline currentStatus={selectedComplaint.status} />
              </div>

              <div className="popup-footer-row">
                <StatusBadge status={selectedComplaint.status} />
                <Link to="/dashboard" className="popup-dashboard-link">
                  View in Dashboard →
                </Link>
              </div>
            </div>
          </InfoWindow>
        )}
      </Map>
    </>
  );
}

/**
 * CommunityMapPage
 * Displays a real, interactive Google Map of civic complaints with category filtering,
 * location search, custom category markers, and clickable InfoWindows.
 */
function CommunityMapPage() {
  const { complaints } = useComplaints();
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchTarget, setSearchTarget] = useState(null);
  const [searchFeedback, setSearchFeedback] = useState('');
  const [fitBoundsTrigger, setFitBoundsTrigger] = useState(0);
  const [mapLoadError, setMapLoadError] = useState('');

  // Listen for Google Maps authentication failures (e.g. restricted/invalid key)
  useEffect(() => {
    const prevAuthFailure = window.gm_authFailure;
    window.gm_authFailure = () => {
      setMapLoadError(
        'Google Maps authentication failed. Please verify your VITE_GOOGLE_MAPS_API_KEY and API restrictions in Google Cloud Console.'
      );
      if (typeof prevAuthFailure === 'function') {
        prevAuthFailure();
      }
    };
    return () => {
      window.gm_authFailure = prevAuthFailure;
    };
  }, []);

  // Filter complaints by category
  const categoryFiltered = useMemo(() => {
    if (activeCategory === 'All') return complaints;
    return complaints.filter((c) => c.category === activeCategory);
  }, [complaints, activeCategory]);

  // Split into mapped (valid lat/lng) and unmapped (missing coordinates)
  const { mappedComplaints, unmappedComplaints } = useMemo(() => {
    const mapped = [];
    const unmapped = [];
    categoryFiltered.forEach((complaint) => {
      const coords = getComplaintGeoCoordinates(complaint);
      if (coords) {
        mapped.push({ ...complaint, coords });
      } else {
        unmapped.push(complaint);
      }
    });
    return { mappedComplaints: mapped, unmappedComplaints: unmapped };
  }, [categoryFiltered]);

  // Handle location search: first check matching complaint locations, then fallback to Google Geocoder if available
  const handleLocationSearch = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      setSearchFeedback('');
      setFitBoundsTrigger((n) => n + 1);
      return;
    }

    const lower = trimmed.toLowerCase();
    const localMatch = mappedComplaints.find(
      (c) =>
        c.location.toLowerCase().includes(lower) ||
        c.title.toLowerCase().includes(lower) ||
        c.id.toLowerCase().includes(lower)
    );

    if (localMatch) {
      setSelectedComplaint(localMatch);
      setSearchTarget({ coords: localMatch.coords, zoom: 14, ts: Date.now() });
      setSearchFeedback(`Showing ${localMatch.id} (${localMatch.location})`);
      return;
    }

    if (typeof window.google !== 'undefined' && window.google.maps?.Geocoder) {
      const geocoder = new window.google.maps.Geocoder();
      geocoder.geocode({ address: trimmed }, (results, status) => {
        if (status === 'OK' && results && results[0]) {
          const loc = results[0].geometry.location;
          setSelectedComplaint(null);
          setSearchTarget({
            coords: { lat: loc.lat(), lng: loc.lng() },
            zoom: 13,
            ts: Date.now()
          });
          setSearchFeedback(`Centered on "${results[0].formatted_address}"`);
        } else {
          setSearchFeedback(`No matching issue or location found for "${trimmed}".`);
        }
      });
    } else {
      setSearchFeedback(`No reported issue matched "${trimmed}".`);
    }
  };

  const handleResetView = () => {
    setSearchQuery('');
    setSearchTarget(null);
    setSearchFeedback('');
    setSelectedComplaint(null);
    setFitBoundsTrigger((n) => n + 1);
  };

  return (
    <div className="community-map-page">
      <PageHeader
        badge={<span className="badge badge-teal">Live Google Maps GIS</span>}
        title="Community Civic Map"
        subtitle="Explore civic issues reported across city neighborhoods. Pan, zoom, search locations, and click markers to inspect live resolution progress."
        action={
          <Link to="/report" className="btn btn-primary">
            + Report Issue Here
          </Link>
        }
      />

      <div className="container">
        {/* Category Filter & Search Controls */}
        <div className="map-controls-card">
          <div className="map-controls-top">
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
                      setSelectedComplaint(null);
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
              Plotting <strong>{mappedComplaints.length}</strong> mapped{' '}
              {mappedComplaints.length === 1 ? 'issue' : 'issues'}
              {unmappedComplaints.length > 0 && (
                <span> ({unmappedComplaints.length} without GPS)</span>
              )}
            </div>
          </div>

          <form className="map-search-bar" onSubmit={handleLocationSearch}>
            <input
              type="search"
              className="map-search-input"
              placeholder="Search by street, area, city, or complaint ID (e.g. Indiranagar, CR-1001)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search map location or complaint"
            />
            <button type="submit" className="btn btn-primary btn-sm">
              Search
            </button>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={handleResetView}
            >
              Reset View
            </button>
          </form>

          {searchFeedback && (
            <div className="map-search-feedback" role="status">
              {searchFeedback}
            </div>
          )}
        </div>

        {/* Interactive Google Map Container */}
        <div className="map-canvas-container" aria-label="Interactive Google Map of Civic Complaints">
          {!apiKey ? (
            <div className="map-state-overlay map-error-state" role="alert">
              <div className="map-error-icon" aria-hidden="true">🗺️</div>
              <h3>Google Maps API Key Not Configured</h3>
              <p>
                Set <code>VITE_GOOGLE_MAPS_API_KEY</code> in your <code>.env</code> file (or
                hosting environment variables) to enable the interactive map.
              </p>
            </div>
          ) : mapLoadError ? (
            <div className="map-state-overlay map-error-state" role="alert">
              <div className="map-error-icon" aria-hidden="true">⚠️</div>
              <h3>Unable to Load Google Maps</h3>
              <p>{mapLoadError}</p>
            </div>
          ) : (
            <APIProvider
              apiKey={apiKey}
              onError={() =>
                setMapLoadError(
                  'Failed to load Google Maps JavaScript API. Check your network connection and API key configuration.'
                )
              }
            >
              <CivicGoogleMapView
                mappedComplaints={mappedComplaints}
                selectedComplaint={selectedComplaint}
                onSelectComplaint={setSelectedComplaint}
                searchTarget={searchTarget}
                fitBoundsTrigger={fitBoundsTrigger}
              />
            </APIProvider>
          )}
        </div>

        {/* Unmapped Complaints Notice (Graceful Handling for Missing Coordinates) */}
        {unmappedComplaints.length > 0 && (
          <div className="map-unmapped-card" role="region" aria-label="Unmapped complaints">
            <div className="unmapped-header">
              <strong>
                📍 {unmappedComplaints.length}{' '}
                {unmappedComplaints.length === 1 ? 'complaint has' : 'complaints have'} no GPS
                coordinates yet:
              </strong>
              <Link to="/dashboard" className="popup-dashboard-link">
                View all in Dashboard →
              </Link>
            </div>
            <ul className="unmapped-list">
              {unmappedComplaints.map((c) => (
                <li key={c.id}>
                  <span className="badge badge-navy">{c.id}</span>{' '}
                  <strong>{c.title}</strong> — {c.location} ({c.status})
                </li>
              ))}
            </ul>
          </div>
        )}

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
                <span>
                  {config.icon} {name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CommunityMapPage;
