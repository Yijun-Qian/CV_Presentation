import type { ReactNode } from 'react';
import type { ResearchIcon as ResearchIconName } from '@/types';

interface ResearchIconProps {
  name: ResearchIconName;
}

/** 本地内联 SVG 图标，避免额外字体 / 图标库依赖 */
export function ResearchIcon({ name }: ResearchIconProps): ReactNode {
  const common = {
    viewBox: '0 0 32 32',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.3,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };

  switch (name) {
    case 'perception':
      return (
        <svg {...common}>
          <path d="M4 16c3.2-5.2 7.2-7.8 12-7.8S24.8 10.8 28 16c-3.2 5.2-7.2 7.8-12 7.8S7.2 21.2 4 16Z" />
          <circle cx="16" cy="16" r="4" />
          <path d="M16 4.2v3M16 24.8v3M4.8 9l2.6 1.5M24.6 21.5l2.6 1.5M4.8 23l2.6-1.5M24.6 10.5l2.6-1.5" />
        </svg>
      );
    case 'control':
      return (
        <svg {...common}>
          <rect x="6" y="10" width="20" height="13" rx="3" />
          <path d="M11 23v3M21 23v3M6 15h20" />
          <circle cx="11.5" cy="19" r="1.4" />
          <circle cx="16" cy="19" r="1.4" />
          <circle cx="20.5" cy="19" r="1.4" />
          <path d="M16 10V6M12.5 6h7" />
        </svg>
      );
    case 'learning':
      return (
        <svg {...common}>
          <circle cx="7" cy="8" r="2.4" />
          <circle cx="25" cy="8" r="2.4" />
          <circle cx="7" cy="24" r="2.4" />
          <circle cx="25" cy="24" r="2.4" />
          <circle cx="16" cy="16" r="3" />
          <path d="M9 9.6 13.6 14M22.6 9.8 18.4 14M9 22.4l4.6-4.6M22.6 22.2 18.4 18" />
        </svg>
      );
    case 'collaboration':
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="3.2" />
          <circle cx="22" cy="13" r="2.6" />
          <path d="M4.5 25c.6-4.2 3.2-6.4 6.5-6.4s5.9 2.2 6.5 6.4" />
          <path d="M18.4 19.4c2.9-.7 6.4 1 7.1 5.6" />
          <path d="M9 5.2v2M6 8h2M20 7.6v2M26 10.6v2" />
        </svg>
      );
  }
}
