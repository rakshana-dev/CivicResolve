import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard';
import { useComplaints } from '../context/ComplaintsContext';
import './LandingPage.css';

/**
 * CivicResolve Landing Page
 * Features Hero section, dynamically calculated live statistics,
 * 4-step workflow, and direct call-to-actions.
 */
function LandingPage() {
  // Dynamically calculate metrics from the live ComplaintsContext (not hard-coded)
  const { getStats } = useComplaints();
  const stats = useMemo(() => getStats(), [getStats]);

  // 4 Core Steps of the CivicResolve workflow
  const steps = [
    {
      num: '01',
      icon: '📸',
      title: 'Report',
      desc: 'Snap a photo, provide the street location, and describe the issue in simple terms.'
    },
    {
      num: '02',
      icon: '🤖',
      title: 'Analyse',
      desc: 'AI categorises the issue, assigns urgency, detects duplicates, and routes to the right team.'
    },
    {
      num: '03',
      icon: '🏢',
      title: 'Assign',
      desc: 'Automated municipal dispatch delivers work orders directly to field engineers.'
    },
    {
      num: '04',
      icon: '✅',
      title: 'Resolve',
      desc: 'Citizens receive timeline updates until the fix is photo-verified and marked resolved.'
    }
  ];

  return (
    <div className="landing-page">
      {/* 1. Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-badge">
            <span className="sparkle">✦</span>
            AI-Assisted Municipal Governance Platform
          </div>

          <h1 className="hero-title">
            Empowering Citizens. <br />
            <span className="highlight">Accelerating Municipal Action.</span>
          </h1>

          <p className="hero-subtext">
            Report potholes, garbage overflows, water leakages, and broken streetlights in seconds.
            CivicResolve leverages intelligent triage to get civic problems resolved fast.
          </p>

          <div className="hero-actions">
            <Link to="/report" className="btn btn-primary btn-lg">
              + Report an Issue
            </Link>
            <Link to="/map" className="btn btn-outline btn-lg">
              📍 Explore Community Map
            </Link>
          </div>

          <div className="hero-guarantee">
            <div className="guarantee-item">
              <span className="guarantee-check">✓</span> No complex government forms
            </div>
            <div className="guarantee-item">
              <span className="guarantee-check">✓</span> Real-time status tracking
            </div>
            <div className="guarantee-item">
              <span className="guarantee-check">✓</span> Intelligent duplicate detection
            </div>
          </div>
        </div>
      </section>

      {/* 2. Real-Time Statistics Section (Dynamically Calculated) */}
      <section className="stats-section" id="stats">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Civic Impact & Accountability</span>
            <h2 className="section-title">Real-Time City Metrics</h2>
            <p className="section-subtitle">
              Calculated live from active citizen reports across municipal wards.
            </p>
          </div>

          <div className="stats-grid">
            <StatCard
              label="Total Complaints"
              value={stats.total}
              icon="📋"
              color="navy"
              helpText="Logged across all wards"
            />
            <StatCard
              label="Pending Review"
              value={stats.pending}
              icon="⏳"
              color="amber"
              helpText="Awaiting department triage"
            />
            <StatCard
              label="In Progress"
              value={stats.inProgress}
              icon="🛠️"
              color="blue"
              helpText="Field teams actively working"
            />
            <StatCard
              label="Resolved Issues"
              value={`${stats.resolved} (${stats.resolutionRate}%)`}
              icon="✅"
              color="teal"
              helpText="Verified municipal resolutions"
            />
          </div>
        </div>
      </section>

      {/* 3. "How It Works" 4-Step Section */}
      <section className="how-it-works-section" id="how-it-works">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Simplified Process</span>
            <h2 className="section-title">How CivicResolve Works</h2>
            <p className="section-subtitle">
              A transparent, 4-step pipeline that transforms citizen reports into verified civic solutions.
            </p>
          </div>

          <div className="steps-grid">
            {steps.map((step) => (
              <div key={step.num} className="step-card">
                <span className="step-number">{step.num}</span>
                <div className="step-icon">{step.icon}</div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Community Callout Banner */}
      <section className="callout-section">
        <div className="container">
          <div className="callout-card">
            <div className="callout-content">
              <h3>See an issue in your neighbourhood?</h3>
              <p>
                Help municipal authorities identify problems early. It takes under 2 minutes
                to lodge a report with an image and instant AI classification.
              </p>
            </div>
            <div className="callout-actions">
              <Link to="/report" className="btn btn-primary btn-lg">
                Report an Issue Now →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default LandingPage;
