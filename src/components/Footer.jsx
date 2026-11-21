import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';
import './Footer.css';

/**
 * CivicResolve Modern Footer Component
 */
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          {/* Brand Info */}
          <div className="footer-brand">
            <Logo size="small" />
            <p>
              An intelligent, transparent civic issue reporting and municipal dispatch platform. 
              Bridging the gap between active citizens and public administration.
            </p>
          </div>

          {/* Citizen Links */}
          <div className="footer-col">
            <h4>For Citizens</h4>
            <ul className="footer-links">
              <li><Link to="/report">Report an Issue</Link></li>
              <li><Link to="/dashboard">Track My Complaints</Link></li>
              <li><Link to="/map">Community Map</Link></li>
              <li><a href="#how-it-works">How It Works</a></li>
            </ul>
          </div>

          {/* Municipal Administration */}
          <div className="footer-col">
            <h4>Municipal Portal</h4>
            <ul className="footer-links">
              <li><Link to="/admin">Department Login</Link></li>
              <li><Link to="/admin">Complaint Triage</Link></li>
              <li><a href="#stats">Resolution Metrics</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Disclaimer */}
        <div className="footer-bottom">
          <p>© {currentYear} CivicResolve. Built for civic good.</p>
          <p className="footer-disclaimer">
            🚀 Built with React, Vite & React Router.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
