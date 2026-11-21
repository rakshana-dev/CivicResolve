import React from 'react';
import './CategoryTag.css';

// Map common civic categories to representative clean icons
const CATEGORY_ICONS = {
  'Roads & Infrastructure': '🛣️',
  'Sanitation & Waste': '🗑️',
  'Water Supply': '💧',
  'Street Lighting': '💡',
  'Drainage & Sewerage': '🌊',
  'Public Health': '🏥',
  'General': '📌'
};

/**
 * Reusable CategoryTag Component
 * Displays the civic department / category with a friendly icon.
 */
function CategoryTag({ category = 'General' }) {
  const icon = CATEGORY_ICONS[category] || '📌';

  return (
    <span className="category-tag">
      <span className="category-tag-icon" aria-hidden="true">{icon}</span>
      <span>{category}</span>
    </span>
  );
}

export default CategoryTag;
