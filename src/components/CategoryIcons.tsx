import React from 'react';

interface ComponentIconProps {
  name: string;
  className?: string;
  strokeColor?: string;
}

export const ComponentIcon: React.FC<ComponentIconProps> = ({
  name,
  className = 'w-10 h-10',
  strokeColor = 'currentColor',
}) => {
  const s = {
    stroke: strokeColor,
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: 'none',
  };

  switch (name) {
    case 'cpu':
      return (
        <svg viewBox="0 0 32 32" className={className}>
          <rect x="6" y="6" width="20" height="20" rx="3" {...s} />
          <rect x="11" y="11" width="10" height="10" rx="1.5" {...s} />
          <path
            d="M13 2v4M17 2v4M21 2v4M13 26v4M17 26v4M21 26v4M2 13h4M2 17h4M2 21h4M26 13h4M26 17h4M26 21h4"
            {...s}
          />
        </svg>
      );
    case 'gpu':
      return (
        <svg viewBox="0 0 32 32" className={className}>
          <rect x="3" y="9" width="26" height="14" rx="2.5" {...s} />
          <circle cx="10" cy="16" r="3.6" {...s} />
          <circle cx="18.5" cy="16" r="3.6" {...s} />
          <path d="M25 9V6M3 20v4h6v-4" {...s} />
        </svg>
      );
    case 'ram':
      return (
        <svg viewBox="0 0 32 32" className={className}>
          <rect x="5" y="7" width="22" height="18" rx="2" {...s} />
          <path d="M10 7v4M14 7v4M18 7v4M22 7v4" {...s} />
          <path d="M9 25l1.6 3M13 25l1.6 3M17 25l1.6 3M21 25l1.6 3" {...s} />
        </svg>
      );
    case 'storage':
      return (
        <svg viewBox="0 0 32 32" className={className}>
          <rect x="7" y="4" width="18" height="24" rx="2.5" {...s} />
          <path d="M11 9h10M11 13h6" {...s} />
          <circle cx="16" cy="20" r="4" {...s} />
          <circle cx="16" cy="20" r="1" fill={strokeColor} />
        </svg>
      );
    case 'mobo':
      return (
        <svg viewBox="0 0 32 32" className={className}>
          <rect x="3" y="3" width="26" height="26" rx="2.5" {...s} />
          <rect x="7" y="7" width="8" height="8" rx="1" {...s} />
          <path d="M19 7h6M19 11h6M19 15h6M7 19h6M7 23h6M17 19h9v6h-9z" {...s} />
        </svg>
      );
    case 'psu':
      return (
        <svg viewBox="0 0 32 32" className={className}>
          <rect x="5" y="8" width="22" height="16" rx="2.5" {...s} />
          <circle cx="12" cy="16" r="4" {...s} />
          <path d="M12 13.2v5.6M9.6 14.4l4.8 3.2M9.6 17.6l4.8-3.2" {...s} />
          <path d="M20 13h4M20 17h4M20 21h1" {...s} />
        </svg>
      );
    case 'cooling':
      return (
        <svg viewBox="0 0 32 32" className={className}>
          <circle cx="16" cy="16" r="12" {...s} />
          <path
            d="M16 16c0-4 3-7 3-7s2 4-1 7c4 0 7 3 7 3s-4 2-7-1c0 4-3 7-3 7s-2-4 1-7c-4 0-7-3-7-3s4-2 7 1z"
            {...s}
          />
          <circle cx="16" cy="16" r="1.6" fill={strokeColor} />
        </svg>
      );
    case 'keyboard':
    case 'peripherals':
      return (
        <svg viewBox="0 0 32 32" className={className}>
          <rect x="3" y="8" width="26" height="16" rx="2.5" {...s} />
          <path
            d="M7 12h2M12 12h2M17 12h2M22 12h2M7 16h2M12 16h2M17 16h2M22 16h2M9 20h14"
            {...s}
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 32 32" className={className}>
          <rect x="6" y="6" width="20" height="20" rx="3" {...s} />
        </svg>
      );
  }
};
