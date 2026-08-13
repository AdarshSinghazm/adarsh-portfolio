import React, { useEffect, useState } from 'react';
import './LoadingScreen.css';

export default function LoadingScreen({ onDone }) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    // Hold briefly then open the curtains
    const leaveTimer = setTimeout(() => setLeaving(true), 400);
    // Unmount after curtains finish sliding out (700ms transition)
    const doneTimer = setTimeout(onDone, 1100);

    return () => {
      clearTimeout(leaveTimer);
      clearTimeout(doneTimer);
    };
  }, [onDone]);

  return (
    <div className={`loading-screen ${leaving ? 'leaving' : ''}`}>
      <div className="loading-panel loading-panel-left" />
      <div className="loading-panel loading-panel-right" />
    </div>
  );
}
