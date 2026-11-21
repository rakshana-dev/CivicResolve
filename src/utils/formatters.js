/**
 * CivicResolve Utility Formatters
 * Simple helper functions for formatting dates and IDs.
 */

/**
 * Format ISO date string into a clean, human-readable format.
 * Example: "2026-11-18T10:30:00Z" -> "18 Nov 2026, 10:30 AM"
 */
export function formatDate(isoString) {
  if (!isoString) return 'Date not available';
  
  try {
    const date = new Date(isoString);
    if (isNaN(date.getTime())) return isoString;

    return new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }).format(date);
  } catch {
    return isoString;
  }
}

/**
 * Format ISO date string into a short date.
 * Example: "2026-11-18T10:30:00Z" -> "18 Nov 2026"
 */
export function formatShortDate(isoString) {
  if (!isoString) return '';
  
  try {
    const date = new Date(isoString);
    if (isNaN(date.getTime())) return isoString;

    return new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }).format(date);
  } catch {
    return isoString;
  }
}

/**
 * Format relative time (e.g., "2 days ago", "Just now")
 */
export function formatRelativeTime(isoString) {
  if (!isoString) return '';
  
  try {
    const date = new Date(isoString);
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);

    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`;

    return formatShortDate(isoString);
  } catch {
    return formatShortDate(isoString);
  }
}
