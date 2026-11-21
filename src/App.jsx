import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ComplaintsProvider } from './context/ComplaintsContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import CitizenDashboard from './pages/CitizenDashboard';
import ReportIssuePage from './pages/ReportIssuePage';
import AIAnalysisPage from './pages/AIAnalysisPage';
import AdminDashboard from './pages/AdminDashboard';
import CommunityMapPage from './pages/CommunityMapPage';

/**
 * Root Application Component
 * Wraps entire app with ComplaintsProvider and sets up BrowserRouter routes.
 */
function App() {
  return (
    <ComplaintsProvider>
      <BrowserRouter>
        <div className="app-layout">
          {/* Sticky Header Navigation */}
          <Navbar />

          {/* Dynamic Route View */}
          <main className="main-content">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/dashboard" element={<CitizenDashboard />} />
              <Route path="/report" element={<ReportIssuePage />} />
              <Route path="/analysis" element={<AIAnalysisPage />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/map" element={<CommunityMapPage />} />
              {/* Fallback to Home */}
              <Route path="*" element={<LandingPage />} />
            </Routes>
          </main>

          {/* Global Footer */}
          <Footer />
        </div>
      </BrowserRouter>
    </ComplaintsProvider>
  );
}

export default App;
