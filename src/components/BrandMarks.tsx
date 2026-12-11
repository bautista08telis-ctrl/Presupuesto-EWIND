import React from 'react';

interface BrandProps {
  className?: string;
  compact?: boolean;
}

/** Official geometric JMEV diamond emblem matching the EWIND technical sheet */
export const JmevEmblem: React.FC<BrandProps> = ({
  className = 'h-7 w-auto',
  compact = false,
}) => (
  <svg
    viewBox={compact ? '0 0 36 36' : '0 0 134 36'}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="JMEV"
    role="img"
  >
    <path d="M14.5 2L5 17.5L8.4 20.6L17.9 5.1L14.5 2Z" fill="currentColor" />
    <path d="M21 7.2L10.3 24.4L13.7 27.6L24.4 10.4L21 7.2Z" fill="currentColor" />
    <path d="M27.3 13.8L16.5 31.2L19.9 34L30.8 16.9L27.3 13.8Z" fill="currentColor" />
    {!compact && (
      <g
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        {/* J */}
        <path d="M53 12.5V20.6C53 23 51.2 24.5 48.2 24.5H41.8C40.1 24.5 39 23.6 39 22.2" />
        {/* M */}
        <path d="M61 24.5V12.5L70 21.4L79 12.5V24.5" />
        {/* E */}
        <path d="M101 12.5H87.5V24.5H101M87.5 18.5H99" />
        {/* V */}
        <path d="M108.5 12.5L117.5 24.5L126.5 12.5" />
      </g>
    )}
  </svg>
);
