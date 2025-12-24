import React, { useEffect, useState } from 'react';

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

// Attaches to window scroll; for long posts this shows a top progress bar
const ReadingProgress = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      const scrolled = clamp((doc.scrollTop / (total || 1)) * 100, 0, 100);
      setProgress(scrolled);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="reading-progress">
      <div className="reading-progress-bar" style={{ width: `${progress}%` }} />
    </div>
  );
};

export default ReadingProgress;
