/**
 * CivicResolve Sample Complaints Dataset
 * 10 realistic complaints situated in a generic Indian city context
 * across different categories, priorities, and statuses.
 *
 * Each image is stored as an optimized, lightweight SVG Data URL
 * to avoid exceeding the browser's ~5MB localStorage quota.
 */

// Simple lightweight SVG placeholder generator for sample complaint images
const createPlaceholderSvg = (title, color) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240" viewBox="0 0 400 240">
    <rect width="100%" height="100%" fill="#F1F5F9"/>
    <rect x="20" y="20" width="360" height="200" rx="8" fill="#E2E8F0"/>
    <circle cx="200" cy="100" r="32" fill="${color}" opacity="0.8"/>
    <text x="200" y="160" font-family="sans-serif" font-size="14" font-weight="600" fill="#0B1F3A" text-anchor="middle">${title}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

export const sampleComplaints = [
  {
    id: "CR-1001",
    title: "Deep Pothole at 5th Main Indiranagar Junction",
    description: "A hazardous 2-foot pothole on the main road right after the traffic light. Multiple two-wheelers have skidded during evening rush hour.",
    location: "5th Main & 100ft Road Junction, Indiranagar",
    lat: 12.9718,
    lng: 77.6412,
    category: "Roads & Infrastructure",
    imageDataUrl: createPlaceholderSvg("Road Pothole Photo", "#D97706"),
    priority: "High",
    department: "Road Maintenance & Public Works Department (PWD)",
    impact: "High risk of road accidents, heavy traffic choke points during peak commuting hours.",
    explanation: "High vehicle density route with acute danger of physical injury to two-wheeler riders.",
    aiSource: "demo-rule-based",
    status: "In Progress",
    createdAt: "2026-11-18T10:30:00Z",
    statusHistory: [
      { status: "Submitted", timestamp: "2026-11-18T10:30:00Z", note: "Complaint logged by citizen via portal" },
      { status: "Under Review", timestamp: "2026-11-18T14:15:00Z", note: "Assigned to Ward Engineer, site survey requested" },
      { status: "In Progress", timestamp: "2026-11-19T09:00:00Z", note: "Asphalt patch crew dispatched with material" }
    ]
  },
  {
    id: "CR-1002",
    title: "Overflowing Garbage Dump near Lajpat Nagar Market",
    description: "Community waste bins have not been cleared for 4 days. Stench is unbearable and stray cattle/dogs are scattering trash across pedestrian footpath.",
    location: "Block 3, Near Central Market Gate, Lajpat Nagar",
    lat: 28.5677,
    lng: 77.2433,
    category: "Sanitation & Waste",
    imageDataUrl: createPlaceholderSvg("Garbage Dump Photo", "#DC2626"),
    priority: "High",
    department: "Solid Waste Management (SWM)",
    impact: "Severe public health hazard, breeding ground for flies and mosquitoes near food stalls.",
    explanation: "Hazardous organic waste accumulation in densely populated commercial area.",
    aiSource: "demo-rule-based",
    status: "Under Review",
    createdAt: "2026-11-19T08:15:00Z",
    statusHistory: [
      { status: "Submitted", timestamp: "2026-11-19T08:15:00Z", note: "Complaint registered with photos" },
      { status: "Under Review", timestamp: "2026-11-19T11:45:00Z", note: "Sanitation inspector notified for truck clearance" }
    ]
  },
  {
    id: "CR-1003",
    title: "Main Water Pipeline Leakage at MG Road",
    description: "Treated clean drinking water is gushing out from a burst pipe under the sidewalk. Thousands of litres wasted since early morning.",
    location: "Opposite Metro Pillar 142, MG Road",
    lat: 12.9756,
    lng: 77.6066,
    category: "Water Supply",
    imageDataUrl: createPlaceholderSvg("Water Pipeline Leak", "#2563EB"),
    priority: "High",
    department: "Water Supply & Sewerage Board (BWSSB / Jal Board)",
    impact: "Large potable water wastage and flooding of nearby basement parking entrances.",
    explanation: "Active pressurised main line fracture requiring emergency valve shutoff.",
    aiSource: "demo-rule-based",
    status: "In Progress",
    createdAt: "2026-11-19T06:45:00Z",
    statusHistory: [
      { status: "Submitted", timestamp: "2026-11-19T06:45:00Z", note: "Automated alert logged by local residents" },
      { status: "Under Review", timestamp: "2026-11-19T07:20:00Z", note: "Emergency repair squad alerted" },
      { status: "In Progress", timestamp: "2026-11-19T08:30:00Z", note: "Main valve isolated, excavation started" }
    ]
  },
  {
    id: "CR-1004",
    title: "Broken Streetlights on Anna Nagar 4th Avenue",
    description: "Four consecutive street lamps are non-functional for over a week, leaving a 200m residential stretch in complete darkness.",
    location: "4th Avenue, Near Park View Apartments, Anna Nagar",
    lat: 13.0850,
    lng: 80.2101,
    category: "Street Lighting",
    imageDataUrl: createPlaceholderSvg("Broken Streetlight", "#D97706"),
    priority: "Medium",
    department: "Electrical Department / Municipal Lighting Division",
    impact: "Safety concerns for women and senior citizens walking after sunset.",
    explanation: "Multiple failed fixtures on a public thoroughfare affecting night-time safety.",
    aiSource: "demo-rule-based",
    status: "Submitted",
    createdAt: "2026-11-20T19:10:00Z",
    statusHistory: [
      { status: "Submitted", timestamp: "2026-11-20T19:10:00Z", note: "Citizen reported via mobile" }
    ]
  },
  {
    id: "CR-1005",
    title: "Clogged Stormwater Drain Causing Waterlogging",
    description: "Plastic bottles and silt have completely choked the roadside drain. Even moderate rain causes water to enter ground floor shops.",
    location: "Sector 18 Market, Near Atta Chowk, Noida",
    lat: 28.5708,
    lng: 77.3261,
    category: "Drainage & Sewerage",
    imageDataUrl: createPlaceholderSvg("Clogged Drain Photo", "#DC2626"),
    priority: "High",
    department: "Stormwater Drainage & Flood Control",
    impact: "Commercial property damage and mosquito breeding in stagnant water.",
    explanation: "Drainage blockage prone to severe urban waterlogging during monsoons.",
    aiSource: "demo-rule-based",
    status: "Resolved",
    createdAt: "2026-11-15T11:00:00Z",
    statusHistory: [
      { status: "Submitted", timestamp: "2026-11-15T11:00:00Z", note: "Reported with photos of silt" },
      { status: "Under Review", timestamp: "2026-11-15T13:30:00Z", note: "Reviewed by sanitation team" },
      { status: "In Progress", timestamp: "2026-11-16T08:00:00Z", note: "Desilting suction machine deployed" },
      { status: "Resolved", timestamp: "2026-11-17T16:45:00Z", note: "Drain fully cleared and grates re-installed" }
    ]
  },
  {
    id: "CR-1006",
    title: "Fallen Tree Branch Obstructing Bus Stop",
    description: "Heavy winds broke a massive banyan tree branch which is now lying across the bus shelter and blocking half the left traffic lane.",
    location: "Road No. 12, Near Cancer Hospital Bus Stop, Banjara Hills",
    lat: 17.4126,
    lng: 78.4398,
    category: "Roads & Infrastructure",
    imageDataUrl: createPlaceholderSvg("Fallen Tree Photo", "#2563EB"),
    priority: "Medium",
    department: "Horticulture & Urban Forestry Department",
    impact: "Bus passengers waiting on roadway; minor traffic congestion.",
    explanation: "Physical obstruction of public transit infrastructure.",
    aiSource: "demo-rule-based",
    status: "Resolved",
    createdAt: "2026-11-16T14:20:00Z",
    statusHistory: [
      { status: "Submitted", timestamp: "2026-11-16T14:20:00Z", note: "Logged by commuter" },
      { status: "Under Review", timestamp: "2026-11-16T15:00:00Z", note: "Horticulture emergency wing assigned" },
      { status: "In Progress", timestamp: "2026-11-16T16:30:00Z", note: "Chainsaw crew on site" },
      { status: "Resolved", timestamp: "2026-11-16T18:30:00Z", note: "Branch sectioned and hauled away" }
    ]
  },
  {
    id: "CR-1007",
    title: "Damaged Manhole Cover on Salt Lake Service Lane",
    description: "A concrete manhole cover is cracked and partially collapsed. A car wheel got stuck yesterday.",
    location: "Sector V, Near Webel Bhawan, Salt Lake",
    lat: 22.5726,
    lng: 88.4339,
    category: "Roads & Infrastructure",
    imageDataUrl: createPlaceholderSvg("Damaged Manhole", "#DC2626"),
    priority: "High",
    department: "Underground Drainage & Sewerage Division",
    impact: "Life-threatening danger for pedestrians in dark, severe vehicular hazard.",
    explanation: "Open manhole hazard requires immediate barricading and slab replacement.",
    aiSource: "demo-rule-based",
    status: "Under Review",
    createdAt: "2026-11-20T09:40:00Z",
    statusHistory: [
      { status: "Submitted", timestamp: "2026-11-20T09:40:00Z", note: "Reported by IT park security officer" },
      { status: "Under Review", timestamp: "2026-11-20T10:15:00Z", note: "Barricade placed, replacement slab ordered" }
    ]
  },
  {
    id: "CR-1008",
    title: "Construction Debris Left on Pedestrian Walkway",
    description: "Unidentified contractor dumped 3 truckloads of brick debris and sand on the footpath, forcing walkers onto the fast-moving arterial road.",
    location: "80 Feet Road, 4th Block, Koramangala",
    lat: 12.9352,
    lng: 77.6245,
    category: "Sanitation & Waste",
    imageDataUrl: createPlaceholderSvg("Construction Debris", "#2563EB"),
    priority: "Low",
    department: "Municipal Enforcement & Anti-Encroachment Cell",
    impact: "Footpath blockage, dust pollution for nearby residents.",
    explanation: "Non-hazardous obstruction requiring contractor notice and debris carting.",
    aiSource: "demo-rule-based",
    status: "Submitted",
    createdAt: "2026-11-21T07:30:00Z",
    statusHistory: [
      { status: "Submitted", timestamp: "2026-11-21T07:30:00Z", note: "Complaint logged by resident welfare association" }
    ]
  },
  {
    id: "CR-1009",
    title: "Contaminated Tap Water with Foul Odour",
    description: "For the last 2 days, municipal tap water has yellowish discoloration and sewage smell. Several children in the colony fell ill.",
    location: "Vipul Khand 2, Near Community Center, Gomti Nagar",
    lat: 26.8518,
    lng: 81.0059,
    category: "Water Supply",
    imageDataUrl: createPlaceholderSvg("Contaminated Tap Water", "#DC2626"),
    priority: "High",
    department: "Public Health & Water Quality Testing Division",
    impact: "High risk of waterborne diseases (cholera, gastroenteritis).",
    explanation: "Cross-contamination of drinking line with sewage line detected.",
    aiSource: "demo-rule-based",
    status: "In Progress",
    createdAt: "2026-11-20T14:00:00Z",
    statusHistory: [
      { status: "Submitted", timestamp: "2026-11-20T14:00:00Z", note: "Urgent health alert raised" },
      { status: "Under Review", timestamp: "2026-11-20T14:45:00Z", note: "Water samples collected for lab bacteriological test" },
      { status: "In Progress", timestamp: "2026-11-20T18:00:00Z", note: "Line flushed, pipe intersection leak inspection active" }
    ]
  },
  {
    id: "CR-1010",
    title: "Flickering High-Mast Light at Main Circle",
    description: "The 30-meter high mast lighting tower is flickering violently like a strobe, distracting drivers at the busy junction.",
    location: "Pari Chowk Roundabout, Greater Noida",
    lat: 28.4671,
    lng: 77.5138,
    category: "Street Lighting",
    imageDataUrl: createPlaceholderSvg("High Mast Light", "#D97706"),
    priority: "Medium",
    department: "Electrical Maintenance Department",
    impact: "Driver disorientation and reduced intersection visibility.",
    explanation: "Faulty ballast or control unit on municipal high-mast installation.",
    aiSource: "demo-rule-based",
    status: "Resolved",
    createdAt: "2026-11-14T20:15:00Z",
    statusHistory: [
      { status: "Submitted", timestamp: "2026-11-14T20:15:00Z", note: "Traffic police flagged the issue" },
      { status: "Under Review", timestamp: "2026-11-15T09:00:00Z", note: "Power unit inspected" },
      { status: "In Progress", timestamp: "2026-11-15T11:30:00Z", note: "Hydraulic crane lifting technician to replace transformer" },
      { status: "Resolved", timestamp: "2026-11-15T15:00:00Z", note: "All 6 LED floodlights restored and tested" }
    ]
  }
];
