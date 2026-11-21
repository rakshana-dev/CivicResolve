import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Reusable CivicResolve Brand Logo
 * Displays a clean modern SVG icon mark paired with brand typography in Navy and Teal.
 */
function Logo({ size = 'medium', clickable = true }) {
  const isLarge = size === 'large';

  const logoContent = (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: isLarge ? '12px' : '10px',
        textDecoration: 'none',
        userSelect: 'none',
      }}
    >
      {/* CivicResolve Geometric Emblem */}
      <svg
        width={isLarge ? 36 : 28}
        height={isLarge ? 36 : 28}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Navy Shield Base */}
        <rect
          x="2"
          y="2"
          width="32"
          height="32"
          rx="8"
          fill="#0B1F3A"
        />
        {/* Teal Civic Pulse / Resolution Checkmark & Arch */}
        <path
          d="M9 19L15 25L27 12"
          stroke="#0F9D8F"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="27" cy="12" r="2.2" fill="#FFFFFF" />
      </svg>

      {/* Brand Text Mark */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <span
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: isLarge ? '1.5rem' : '1.25rem',
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            color: 'var(--color-navy)',
          }}
        >
          Civic<span style={{ color: 'var(--color-teal)' }}>Resolve</span>
        </span>
        {isLarge && (
          <span
            style={{
              fontSize: '0.75rem',
              color: 'var(--color-text-muted)',
              fontWeight: 500,
              letterSpacing: '0.04em',
            }}
          >
            MUNICIPAL RESOLUTION PLATFORM
          </span>
        )}
      </div>
    </div>
  );

  if (clickable) {
    return (
      <Link to="/" style={{ textDecoration: 'none', display: 'inline-flex' }}>
        {logoContent}
      </Link>
    );
  }

  return logoContent;
}

export default Logo;
