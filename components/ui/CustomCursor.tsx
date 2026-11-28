'use client';

import React, { useEffect, useState } from 'react';

export function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isVisible, setIsVisible] = useState(false);
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    // Only enable on desktop with fine pointer
    if (window.matchMedia('(pointer: fine)').matches) {
      const handleMouseMove = (e: MouseEvent) => {
        setPosition({ x: e.clientX, y: e.clientY });
        if (!isVisible) setIsVisible(true);

        // Detect if target is interactive
        const target = e.target as HTMLElement | null;
        if (target) {
          const clickable =
            target.tagName === 'BUTTON' ||
            target.tagName === 'A' ||
            target.closest('button') ||
            target.closest('a') ||
            target.getAttribute('role') === 'button';
          setIsPointer(!!clickable);
        }
      };

      const handleMouseLeave = () => setIsVisible(false);

      window.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseleave', handleMouseLeave);
      };
    }
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Center dot */}
      <div
        className="cursor-dot w-2 h-2 bg-[#B9EF78] transition-transform duration-75 ease-out"
        style={{
          transform: `translate(${position.x - 4}px, ${position.y - 4}px) scale(${
            isPointer ? 1.6 : 1
          })`,
        }}
      />
      {/* Outer ring */}
      <div
        className="cursor-dot w-9 h-9 border border-[#B9EF78]/40 transition-transform duration-150 ease-out"
        style={{
          transform: `translate(${position.x - 18}px, ${position.y - 18}px) scale(${
            isPointer ? 1.4 : 1
          })`,
        }}
      />
    </>
  );
}
