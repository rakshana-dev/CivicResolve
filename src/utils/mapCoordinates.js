/**
 * CivicResolve Map Coordinate Mapping Utility
 *
 * Resolves geographic coordinates (lat/lng) for complaints and provides
 * category & status styling tokens for Google Maps markers.
 */

// Geographic coordinates for the 10 seeded sample complaints
export const PRESET_GEO_COORDINATES = {
  'CR-1001': { lat: 12.9718, lng: 77.6412 }, // Indiranagar, Bengaluru
  'CR-1002': { lat: 28.5677, lng: 77.2433 }, // Lajpat Nagar, New Delhi
  'CR-1003': { lat: 12.9756, lng: 77.6066 }, // MG Road, Bengaluru
  'CR-1004': { lat: 13.0850, lng: 80.2101 }, // Anna Nagar, Chennai
  'CR-1005': { lat: 28.5708, lng: 77.3261 }, // Sector 18, Noida
  'CR-1006': { lat: 17.4126, lng: 78.4398 }, // Banjara Hills, Hyderabad
  'CR-1007': { lat: 22.5726, lng: 88.4339 }, // Salt Lake, Kolkata
  'CR-1008': { lat: 12.9352, lng: 77.6245 }, // Koramangala, Bengaluru
  'CR-1009': { lat: 26.8518, lng: 81.0059 }, // Gomti Nagar, Lucknow
  'CR-1010': { lat: 28.4671, lng: 77.5138 }  // Pari Chowk, Greater Noida
};

// Default map center (India) when showing all complaints across cities
export const DEFAULT_MAP_CENTER = { lat: 21.1458, lng: 79.0882 };
export const DEFAULT_MAP_ZOOM = 5;

/**
 * Resolve valid { lat, lng } coordinates for a complaint, or null if unavailable.
 * Never fabricates coordinates for unmapped complaints.
 *
 * @param {Object} complaint
 * @returns {{ lat: number, lng: number } | null}
 */
export function getComplaintGeoCoordinates(complaint) {
  if (!complaint) return null;

  if (
    typeof complaint.lat === 'number' &&
    typeof complaint.lng === 'number' &&
    Number.isFinite(complaint.lat) &&
    Number.isFinite(complaint.lng)
  ) {
    return { lat: complaint.lat, lng: complaint.lng };
  }

  if (complaint.id && PRESET_GEO_COORDINATES[complaint.id]) {
    return PRESET_GEO_COORDINATES[complaint.id];
  }

  return null;
}

/**
 * Category color definitions for map markers and legend
 */
export const CATEGORY_COLORS = {
  'Roads & Infrastructure': {
    color: '#D97706',
    bg: '#FEF3C7',
    icon: '🛣️'
  },
  'Sanitation & Waste': {
    color: '#DC2626',
    bg: '#FEE2E2',
    icon: '🗑️'
  },
  'Water Supply': {
    color: '#2563EB',
    bg: '#EFF6FF',
    icon: '💧'
  },
  'Street Lighting': {
    color: '#CA8A04',
    bg: '#FFFBEB',
    icon: '💡'
  },
  'Drainage & Sewerage': {
    color: '#0D9488',
    bg: '#CCFBF1',
    icon: '🌊'
  },
  'Public Health': {
    color: '#0F9D8F',
    bg: '#E6F6F4',
    icon: '🏥'
  },
  'General': {
    color: '#64748B',
    bg: '#F1F5F9',
    icon: '📌'
  }
};

/**
 * Status accent colors for marker badges
 */
export const STATUS_PIN_COLORS = {
  'Submitted': '#64748B',
  'Under Review': '#D97706',
  'In Progress': '#2563EB',
  'Resolved': '#0F9D8F'
};
