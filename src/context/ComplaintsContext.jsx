import React, { createContext, useContext, useCallback } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { sampleComplaints } from '../data/sampleComplaints';

// 1. Create the React Context
export const ComplaintsContext = createContext(null);

// Storage key used across the application
const STORAGE_KEY = 'civicresolve_complaints';

/**
 * ComplaintsProvider Component
 * Wraps the application and supplies complaints state, persistence,
 * and management functions (addComplaint, updateStatus, getStats) to all children.
 */
export function ComplaintsProvider({ children }) {
  // Use our custom hook to persist complaints in localStorage.
  // Seeds with sampleComplaints only the first time the app is launched.
  const [complaints, setComplaints] = useLocalStorage(STORAGE_KEY, sampleComplaints);

  /**
   * Add a new complaint to the system.
   * Generates a new sequential ID, sets status to 'Submitted', and prepends to list.
   */
  const addComplaint = useCallback((complaintData) => {
    setComplaints((prevComplaints) => {
      // Generate next sequential ID like CR-1011
      const numericIds = prevComplaints
        .map((c) => parseInt(c.id.replace('CR-', ''), 10))
        .filter((num) => !isNaN(num));

      const nextIdNumber = numericIds.length > 0 ? Math.max(...numericIds) + 1 : 1001;
      const newId = `CR-${nextIdNumber}`;

      const now = new Date().toISOString();

      const newRecord = {
        id: newId,
        title: complaintData.title || 'Civic Issue Report',
        description: complaintData.description || '',
        location: complaintData.location || 'Location not specified',
        lat: typeof complaintData.lat === 'number' ? complaintData.lat : null,
        lng: typeof complaintData.lng === 'number' ? complaintData.lng : null,
        category: complaintData.category || 'General Civic Concern',
        imageDataUrl: complaintData.imageDataUrl || null,
        priority: complaintData.priority || 'Medium',
        department: complaintData.department || 'Municipal Public Works',
        impact: complaintData.impact || 'Community concern requiring department attention.',
        explanation: complaintData.explanation || 'Classified via rule-based keyword triage.',
        aiSource: complaintData.aiSource || 'demo-rule-based',
        status: 'Submitted',
        createdAt: now,
        statusHistory: [
          {
            status: 'Submitted',
            timestamp: now,
            note: 'Complaint registered by citizen via web portal'
          }
        ]
      };

      // Put the newest complaint at the top of the list
      return [newRecord, ...prevComplaints];
    });
  }, [setComplaints]);

  /**
   * Update the status of an existing complaint (e.g. from Admin Dashboard).
   * Appends an entry to statusHistory so the timeline reflects the change.
   */
  const updateStatus = useCallback((id, newStatus, note = '') => {
    setComplaints((prevComplaints) => {
      const timestamp = new Date().toISOString();

      return prevComplaints.map((item) => {
        if (item.id !== id) return item;

        const defaultNote = `Status changed to ${newStatus}`;
        const newHistoryEntry = {
          status: newStatus,
          timestamp,
          note: note.trim() || defaultNote
        };

        return {
          ...item,
          status: newStatus,
          statusHistory: [...(item.statusHistory || []), newHistoryEntry]
        };
      });
    });
  }, [setComplaints]);

  /**
   * Get dynamic statistics calculated from the live complaints array.
   */
  const getStats = useCallback(() => {
    const total = complaints.length;
    const resolved = complaints.filter((c) => c.status === 'Resolved').length;
    const inProgress = complaints.filter((c) => c.status === 'In Progress').length;
    const underReview = complaints.filter((c) => c.status === 'Under Review').length;
    const submitted = complaints.filter((c) => c.status === 'Submitted').length;
    
    // Pending includes issues not yet resolved
    const pending = total - resolved;
    const highPriority = complaints.filter((c) => c.priority === 'High' && c.status !== 'Resolved').length;
    const resolutionRate = total > 0 ? Math.round((resolved / total) * 100) : 0;

    return {
      total,
      pending,
      submitted,
      underReview,
      inProgress,
      resolved,
      highPriority,
      resolutionRate
    };
  }, [complaints]);

  /**
   * Reset data back to default sample complaints (helpful for testing & demo resets)
   */
  const resetToSample = useCallback(() => {
    setComplaints(sampleComplaints);
  }, [setComplaints]);

  const value = {
    complaints,
    addComplaint,
    updateStatus,
    getStats,
    resetToSample
  };

  return (
    <ComplaintsContext.Provider value={value}>
      {children}
    </ComplaintsContext.Provider>
  );
}

/**
 * Custom hook to easily consume ComplaintsContext anywhere in the app.
 */
export function useComplaints() {
  const context = useContext(ComplaintsContext);
  if (!context) {
    throw new Error('useComplaints must be used within a ComplaintsProvider');
  }
  return context;
}

export default ComplaintsContext;
