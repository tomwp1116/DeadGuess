import React from 'react';

interface IconProps {
  className?: string;
}

export const CassetteIcon: React.FC<IconProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 100 64"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    aria-hidden="true"
    className={className}
  >
    {/* Outer shell */}
    <rect x="1" y="1" width="98" height="62" />
    {/* Label divider */}
    <line x1="1" y1="22" x2="99" y2="22" />
    {/* Pencil-rewind holes */}
    <circle cx="22" cy="13" r="1.25" fill="currentColor" stroke="none" />
    <circle cx="78" cy="13" r="1.25" fill="currentColor" stroke="none" />
    {/* Tape window */}
    <rect x="12" y="30" width="76" height="22" />
    {/* Left reel */}
    <circle cx="28" cy="41" r="6.5" />
    <circle cx="28" cy="41" r="2" fill="currentColor" stroke="none" />
    {/* Right reel */}
    <circle cx="72" cy="41" r="6.5" />
    <circle cx="72" cy="41" r="2" fill="currentColor" stroke="none" />
    {/* Tape strip */}
    <line x1="34.5" y1="41" x2="65.5" y2="41" strokeWidth="1" />
  </svg>
);
