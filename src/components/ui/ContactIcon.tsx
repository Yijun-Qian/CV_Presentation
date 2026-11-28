import type { ReactNode } from 'react';
import type { ContactIcon as ContactIconName } from '@/types';

interface ContactIconProps {
  name: ContactIconName;
}

export function ContactIcon({ name }: ContactIconProps): ReactNode {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };

  switch (name) {
    case 'mail':
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <path d="m4 7 8 6 8-6" />
        </svg>
      );
    case 'github':
      return (
        <svg {...common}>
          <path d="M9 19c-4 1.2-4-2.2-5.5-2.8M15 21v-3.4c0-1 .1-1.5-.5-2.1 2.4-.3 4.8-1.2 4.8-5.2a4 4 0 0 0-1.1-2.8 3.7 3.7 0 0 0-.1-2.8s-.9-.3-3 1.1a10.3 10.3 0 0 0-5.2 0C7.8 3.4 6.9 3.7 6.9 3.7a3.7 3.7 0 0 0-.1 2.8A4 4 0 0 0 5.7 9.3c0 4 2.4 4.9 4.8 5.2-.5.6-.5 1.2-.5 2.1V21" />
        </svg>
      );
    case 'scholar':
      return (
        <svg {...common}>
          <path d="m12 3 9 5-9 5-9-5 9-5Z" />
          <path d="M6 10.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-5.5" />
          <path d="M21 8v6" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M7.5 10.5V17M7.5 7.4v.1M11.5 17v-3.7c0-1.6 2.8-2 2.8.2V17" />
        </svg>
      );
    case 'cv':
      return (
        <svg {...common}>
          <path d="M7 3h7l4 4v14H7V3Z" />
          <path d="M14 3v4h4M10 12h5M10 15.5h5M10 19h3" />
        </svg>
      );
  }
}
