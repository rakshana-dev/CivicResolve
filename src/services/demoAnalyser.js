/**
 * CivicResolve Rule-Based Demo Analyzer (src/services/demoAnalyser.js)
 * 
 * IMPORTANT: This is an offline, rule-based simulator using keyword heuristics.
 * It is NOT a live Google Gemini API response.
 * It provides a deterministic, reliable demo experience during hackathons
 * and is structured so that it can be cleanly swapped with real Gemini API calls
 * in src/services/aiService.js without altering UI component signatures.
 */

// Keyword dictionaries for department routing and category classification
const CATEGORY_RULES = [
  {
    category: 'Roads & Infrastructure',
    department: 'Road Maintenance & Public Works Department (PWD)',
    keywords: [
      'pothole', 'road', 'asphalt', 'tar', 'crater', 'divider', 'footpath', 
      'sidewalk', 'pavement', 'manhole', 'bridge', 'flyover', 'traffic signal',
      'speed breaker', 'cave-in', 'sinkhole'
    ],
    defaultImpact: 'Road safety hazard, vehicular damage risk, and traffic congestion choke points.'
  },
  {
    category: 'Sanitation & Waste',
    department: 'Solid Waste Management (SWM) Division',
    keywords: [
      'garbage', 'waste', 'trash', 'dump', 'stench', 'litter', 'dustbin', 
      'debris', 'rubbish', 'dead animal', 'rotting', 'spill', 'sweep'
    ],
    defaultImpact: 'Public hygiene risk, foul odor, and breeding ground for stray animals and pests.'
  },
  {
    category: 'Water Supply',
    department: 'Water Supply & Sewerage Board (BWSSB / Jal Board)',
    keywords: [
      'water', 'pipeline', 'pipe', 'leak', 'leakage', 'drinking water', 'tap', 
      'burst', 'tanker', 'no water', 'supply', 'pressure', 'contamination', 'dirty water'
    ],
    defaultImpact: 'Loss of potable drinking water, residential supply disruption, and local surface flooding.'
  },
  {
    category: 'Street Lighting',
    department: 'Municipal Electrical & Lighting Division',
    keywords: [
      'light', 'streetlight', 'lamp', 'dark', 'darkness', 'flicker', 'flickering', 
      'wire', 'pole', 'bulb', 'illumination', 'high mast', 'blackout'
    ],
    defaultImpact: 'Night-time pedestrian vulnerability, increased crime opportunity, and poor road visibility.'
  },
  {
    category: 'Drainage & Sewerage',
    department: 'Stormwater Drainage & Flood Control',
    keywords: [
      'drain', 'drainage', 'gutter', 'sewer', 'sewage', 'clogged', 'blocked', 
      'waterlogging', 'overflow', 'overflowing', 'monsoon', 'stagnant', 'culvert'
    ],
    defaultImpact: 'Severe urban waterlogging, mosquito breeding, and foul sewage backflow into homes.'
  },
  {
    category: 'Public Health',
    department: 'Public Health & Disease Surveillance Department',
    keywords: [
      'health', 'dengue', 'malaria', 'mosquito', 'epidemic', 'fever', 'clinic', 
      'dispensary', 'poison', 'fumes', 'smoke', 'chemical'
    ],
    defaultImpact: 'Acute community health emergency with potential vector-borne epidemic outbreaks.'
  }
];

// Keywords indicating critical urgency and public danger
const HIGH_PRIORITY_KEYWORDS = [
  'urgent', 'danger', 'hazard', 'severe', 'accident', 'injury', 'bleed', 
  'collapsed', 'burst', 'children', 'elderly', 'hospital', 'school', 
  'emergency', 'life threatening', 'flooded', 'choked', 'sparking', 'exposed'
];

const LOW_PRIORITY_KEYWORDS = [
  'minor', 'small', 'cosmetic', 'paint', 'debris', 'aesthetic', 'cleaning', 
  'inconvenience', 'rough'
];

/**
 * Check whether a similar complaint already exists in the same category
 * with overlapping location or title words.
 */
export function checkDuplicateComplaint(formData, existingComplaints = []) {
  if (!existingComplaints || existingComplaints.length === 0) {
    return { hasDuplicate: false, matchedComplaint: null, reason: '' };
  }

  const newLocation = (formData.location || '').toLowerCase();
  const newTitle = (formData.title || '').toLowerCase();
  const newCategory = formData.category;

  // Extract meaningful words (> 3 chars)
  const locationWords = newLocation
    .replace(/[^a-z0-9\s]/g, '')
    .split(/\s+/)
    .filter((w) => w.length > 3 && !['road', 'street', 'near', 'block', 'main', 'cross'].includes(w));

  for (const existing of existingComplaints) {
    // Only check unresolved complaints
    if (existing.status === 'Resolved') continue;

    const existingLoc = (existing.location || '').toLowerCase();
    const existingTitle = (existing.title || '').toLowerCase();

    // Check same category
    const isSameCategory = existing.category === newCategory;

    // Check location word overlap
    const hasLocationOverlap = locationWords.some((word) => existingLoc.includes(word));

    // Check title similarity
    const hasTitleOverlap =
      (newTitle.includes('pothole') && existingTitle.includes('pothole')) ||
      (newTitle.includes('leak') && existingTitle.includes('leak')) ||
      (newTitle.includes('garbage') && existingTitle.includes('garbage')) ||
      (newTitle.includes('light') && existingTitle.includes('light'));

    if (isSameCategory && (hasLocationOverlap || (hasTitleOverlap && locationWords.length === 0))) {
      return {
        hasDuplicate: true,
        matchedComplaint: existing,
        reason: `A similar open report (${existing.id}: "${existing.title}") is already filed near "${existing.location}". Your report may be merged with it.`
      };
    }
  }

  return { hasDuplicate: false, matchedComplaint: null, reason: '' };
}

/**
 * Analyze issue text using keyword pattern matching.
 * 
 * @param {Object} formData - { title, description, location, category }
 * @param {Array} existingComplaints - list of active complaints for duplicate detection
 * @returns {Object} analyzed results with confidence indicator and duplicate hints
 */
export function analyzeWithDemoRules(formData, existingComplaints = []) {
  const combinedText = `${formData.title || ''} ${formData.description || ''}`.toLowerCase();

  // 1. Identify category match by counting keyword hits
  let bestCategory = null;
  let maxKeywordHits = 0;
  let matchedKeywords = [];

  for (const rule of CATEGORY_RULES) {
    const hits = rule.keywords.filter((kw) => combinedText.includes(kw));
    if (hits.length > maxKeywordHits) {
      maxKeywordHits = hits.length;
      bestCategory = rule;
      matchedKeywords = hits;
    }
  }

  // Fallback if no keywords matched or user manually specified a category
  if (!bestCategory) {
    const manualMatch = CATEGORY_RULES.find((r) => r.category === formData.category);
    bestCategory = manualMatch || CATEGORY_RULES[0];
  }

  // 2. Determine Priority Level
  const highPriorityHits = HIGH_PRIORITY_KEYWORDS.filter((kw) => combinedText.includes(kw));
  const lowPriorityHits = LOW_PRIORITY_KEYWORDS.filter((kw) => combinedText.includes(kw));

  let priority = 'Medium';
  let priorityReason = 'Standard municipal maintenance scheduling.';

  if (highPriorityHits.length > 0) {
    priority = 'High';
    priorityReason = `Urgent keywords detected (${highPriorityHits.slice(0, 3).join(', ')}), indicating imminent safety risk or infrastructure disruption.`;
  } else if (lowPriorityHits.length > 0 && maxKeywordHits <= 1) {
    priority = 'Low';
    priorityReason = 'Non-hazardous issue with low risk to general public mobility.';
  } else {
    priority = 'Medium';
    priorityReason = 'Active neighbourhood disruption requiring standard department dispatch.';
  }

  // 3. Compute Confidence Score & Level
  let confidenceLevel = 'Medium';
  let confidenceScore = 75;
  let confidenceReason = 'Moderately strong keyword correlation in issue description.';

  if (maxKeywordHits >= 3 || (maxKeywordHits >= 2 && highPriorityHits.length > 0)) {
    confidenceLevel = 'High';
    confidenceScore = 94;
    confidenceReason = `Strong multi-keyword match (${matchedKeywords.slice(0, 3).join(', ')}) with precise municipal department classification.`;
  } else if (maxKeywordHits === 0) {
    confidenceLevel = 'Low';
    confidenceScore = 52;
    confidenceReason = 'Few diagnostic keywords found; classified using citizen-selected category fallback.';
  }

  // 4. Duplicate Check
  const duplicateHint = checkDuplicateComplaint(
    { ...formData, category: bestCategory.category },
    existingComplaints
  );

  // 5. Compose Triage Explanation
  const explanation = `${bestCategory.category} problem identified based on keyword triage (${
    matchedKeywords.length > 0 ? matchedKeywords.slice(0, 4).join(', ') : 'general description'
  }). Recommended dispatch to ${bestCategory.department}. ${priorityReason}`;

  return {
    category: bestCategory.category,
    priority,
    department: bestCategory.department,
    impact: bestCategory.defaultImpact,
    explanation,
    confidence: {
      level: confidenceLevel,
      score: confidenceScore,
      reason: confidenceReason
    },
    aiSource: 'demo-rule-based',
    duplicateHint
  };
}
