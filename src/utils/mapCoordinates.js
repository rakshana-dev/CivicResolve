/**
 * CivicResolve Map Coordinate Mapping Utility
 * 
 * Provides deterministic percentage coordinates (x: 15% - 85%, y: 15% - 85%)
 * for both existing sample complaints and any newly reported complaints.
 * 
 * This ensures that ANY complaint submitted through the Report Issue form
 * immediately appears on the Community Map without needing an external GIS server.
 */

// Known coordinate presets for initial sample complaints (placed across simulated wards)
const PRESET_COORDINATES = {
  'CR-1001': { x: 38, y: 42, ward: 'Ward 4 - Central Indiranagar' },
  'CR-1002': { x: 64, y: 28, ward: 'Ward 2 - Lajpat Market' },
  'CR-1003': { x: 46, y: 56, ward: 'Ward 5 - MG Metro Corridor' },
  'CR-1004': { x: 24, y: 66, ward: 'Ward 7 - Anna Nagar West' },
  'CR-1005': { x: 74, y: 36, ward: 'Ward 3 - Sector 18 Commercial' },
  'CR-1006': { x: 52, y: 74, ward: 'Ward 8 - Banjara Hills Green' },
  'CR-1007': { x: 82, y: 50, ward: 'Ward 6 - Salt Lake IT Zone' },
  'CR-1008': { x: 32, y: 60, ward: 'Ward 5 - Koramangala Civic' },
  'CR-1009': { x: 68, y: 64, ward: 'Ward 9 - Gomti Riverfront' },
  'CR-1010': { x: 78, y: 22, ward: 'Ward 1 - Expressway Circle' }
};

/**
 * Generate a deterministic position for any newly created complaint
 * based on a hash of its ID and location string.
 */
function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0; // Convert to 32bit integer
  }
  return Math.abs(hash);
}

/**
 * Get map canvas coordinates (percentages) for a complaint.
 * 
 * @param {Object} complaint - Complaint object from ComplaintsContext
 * @returns {{ x: number, y: number, ward: string }}
 */
export function getComplaintCoordinates(complaint) {
  if (!complaint) return { x: 50, y: 50, ward: 'Municipal Zone' };

  // 1. Check if ID has a predefined spot on the city grid
  if (PRESET_COORDINATES[complaint.id]) {
    return PRESET_COORDINATES[complaint.id];
  }

  // 2. Deterministically calculate position for newly created complaints
  // Keep coordinates between 18% and 82% to avoid border clipping
  const seed = `${complaint.id || ''}-${complaint.location || ''}`;
  const hash = hashString(seed);

  const x = 18 + (hash % 64);
  const y = 18 + ((hash * 7) % 62);
  const wardNumber = (hash % 9) + 1;

  return {
    x,
    y,
    ward: `Ward ${wardNumber} - Citizen District`
  };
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
    color: '#D97706',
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
