import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import Logo from './Logo';
import './Navbar.css';

/**
 * CivicResolve Sticky Navigation Bar
 * Contains responsive navigation links, route highlights, and primary CTA.
 */
function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="navbar-header">
      <div className="container navbar-container">
        {/* Brand Logo */}
        <Logo />

        {/* Desktop & Mobile Navigation Links */}
        <nav
          className={`navbar-nav ${mobileMenuOpen ? 'open' : ''}`}
          aria-label="Main Navigation"
        >
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            onClick={closeMenu}
          >
            Home
          </NavLink>

          <NavLink
            to="/dashboard"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            onClick={closeMenu}
          >
            Citizen Dashboard
          </NavLink>

          <NavLink
            to="/map"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            onClick={closeMenu}
          >
            Community Map
          </NavLink>

          <NavLink
            to="/admin"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            onClick={closeMenu}
          >
            Admin Portal
          </NavLink>

          {/* Mobile-only Action Buttons */}
          <li className="mobile-action-item">
            <Link
              to="/report"
              className="btn btn-primary"
              onClick={closeMenu}
            >
              + Report an Issue
            </Link>
          </li>
        </nav>

        {/* Desktop Quick Actions */}
        <div className="navbar-actions">
          <Link to="/admin" className="admin-badge-link" title="Switch to Admin Management View">
            <span>🛡️</span> Admin View
          </Link>
          <Link to="/report" className="btn btn-primary btn-sm">
            + Report an Issue
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          className="mobile-menu-toggle"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>
    </header>
  );
}

export default Navbar;
