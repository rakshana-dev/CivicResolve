import React from 'react';
import './StatusTimeline.css';

// The 4 sequential stages of a complaint's lifecycle
const STEPS = [
  'Submitted',
  'Under Review',
  'In Progress',
  'Resolved'
];

/**
 * Reusable StatusTimeline Component
 * Shows progression: Submitted → Under Review → In Progress → Resolved.
 */
function StatusTimeline({ currentStatus = 'Submitted' }) {
  const currentIndex = STEPS.indexOf(currentStatus);
  const activeIndex = currentIndex === -1 ? 0 : currentIndex;

  return (
    <div className="status-timeline" aria-label={`Status progress: ${currentStatus}`}>
      {STEPS.map((step, index) => {
        const isCompleted = index < activeIndex;
        const isCurrent = index === activeIndex;

        let statusClass = '';
        if (isCompleted) statusClass = 'completed';
        else if (isCurrent) statusClass = 'current';

        return (
          <div key={step} className={`timeline-step ${statusClass}`}>
            <div className="timeline-step-indicator" aria-hidden="true">
              {isCompleted ? '✓' : index + 1}
            </div>
            <span className="timeline-step-label">{step}</span>
          </div>
        );
      })}
    </div>
  );
}

export default StatusTimeline;
