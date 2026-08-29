import React, { useEffect, useState } from 'react';
import { ReadingPreferences } from '../types';

interface ReadingRulerProps {
  preferences: ReadingPreferences;
  containerRef: React.RefObject<HTMLDivElement | null>;
}

export const ReadingRuler: React.FC<ReadingRulerProps> = ({ preferences, containerRef }) => {
  const [mouseY, setMouseY] = useState<number | null>(null);

  useEffect(() => {
    if (!preferences.readingRulerEnabled) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      if (e.clientY >= rect.top && e.clientY <= rect.bottom) {
        setMouseY(e.clientY - rect.top);
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!containerRef.current || e.touches.length === 0) return;
      const rect = containerRef.current.getBoundingClientRect();
      const touchY = e.touches[0].clientY;
      if (touchY >= rect.top && touchY <= rect.bottom) {
        setMouseY(touchY - rect.top);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [preferences.readingRulerEnabled, containerRef]);

  if (!preferences.readingRulerEnabled || mouseY === null) return null;

  const rulerHeight = preferences.readingRulerHeight || 60;
  const topPos = Math.max(0, mouseY - rulerHeight / 2);

  return (
    <div
      id="reading-ruler-overlay"
      className="absolute inset-0 pointer-events-none z-20 overflow-hidden"
    >
      {/* Top darkened area */}
      <div
        className="absolute left-0 right-0 top-0 bg-slate-900/20 backdrop-blur-[0.5px] transition-all duration-75"
        style={{ height: `${topPos}px` }}
      />

      {/* Focused reading slot */}
      <div
        className="reading-guide-line absolute left-0 right-0 border-y-2 border-amber-400/80 bg-amber-300/10 shadow-[0_0_15px_rgba(245,158,11,0.2)]"
        style={{
          top: `${topPos}px`,
          height: `${rulerHeight}px`,
        }}
      >
        <div className="absolute -left-1 top-1/2 -translate-y-1/2 w-2 h-6 bg-amber-500 rounded-r-md" />
        <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-2 h-6 bg-amber-500 rounded-l-md" />
      </div>

      {/* Bottom darkened area */}
      <div
        className="absolute left-0 right-0 bottom-0 bg-slate-900/20 backdrop-blur-[0.5px] transition-all duration-75"
        style={{ top: `${topPos + rulerHeight}px` }}
      />
    </div>
  );
};
