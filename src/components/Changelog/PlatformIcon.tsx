import type {ReactNode} from 'react';
import type {PlatformId} from '@site/src/data/changelog';

type Props = {
  platform: PlatformId;
  className?: string;
  size?: number;
};

export default function PlatformIcon({
  platform,
  className,
  size = 18,
}: Props): ReactNode {
  const shared = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.9,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
    'aria-hidden': true as const,
  };

  switch (platform) {
    case 'windows':
      return (
        <svg {...shared}>
          <rect x="3" y="3" width="8" height="8" rx="1.4" />
          <rect x="13" y="3" width="8" height="8" rx="1.4" />
          <rect x="3" y="13" width="8" height="8" rx="1.4" />
          <rect x="13" y="13" width="8" height="8" rx="1.4" />
        </svg>
      );
    case 'macos':
      return (
        <svg {...shared}>
          <rect x="3" y="4" width="18" height="12.5" rx="2.2" />
          <path d="M2 19.5h20" />
          <path d="M9.5 16.5v3" />
          <path d="M14.5 16.5v3" />
        </svg>
      );
    case 'linux':
      return (
        <svg {...shared}>
          <rect x="3" y="4" width="18" height="16" rx="2.4" />
          <path d="m7.5 10 3 2.5-3 2.5" />
          <path d="M12.5 15h4" />
        </svg>
      );
    case 'docker':
      return (
        <svg {...shared}>
          <rect x="4" y="10" width="4" height="3.5" rx="0.6" />
          <rect x="9.5" y="10" width="4" height="3.5" rx="0.6" />
          <rect x="15" y="10" width="4" height="3.5" rx="0.6" />
          <rect x="9.5" y="5.5" width="4" height="3.5" rx="0.6" />
          <path d="M2.5 14.5h19c-.7 3.2-3.4 5-7.8 5H8.8c-3.9 0-6.3-1.8-6.3-5Z" />
        </svg>
      );
    case 'openwrt':
      return (
        <svg {...shared}>
          <rect x="3" y="13" width="18" height="6.5" rx="2" />
          <path d="M7 16.25h.01" />
          <path d="M11 16.25h.01" />
          <path d="M15 16.25h2" />
          <path d="M8 13V8.5" />
          <path d="M16 13V6.5" />
          <path d="M5.5 7.5a3.6 3.6 0 0 1 5 0" />
          <path d="M13.5 5.5a3.6 3.6 0 0 1 5 0" />
        </svg>
      );
    case 'ios':
      return (
        <svg {...shared}>
          <rect x="6" y="2.5" width="12" height="19" rx="2.8" />
          <path d="M10.2 5.5h3.6" />
          <path d="M11.5 18.5h1" />
        </svg>
      );
    case 'android':
      return (
        <svg {...shared}>
          <rect x="3" y="4.5" width="18" height="12.5" rx="2.2" />
          <path d="M8 20h8" />
          <path d="M12 17v3" />
          <circle cx="9.2" cy="10.8" r="0.9" fill="currentColor" stroke="none" />
          <circle cx="14.8" cy="10.8" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'harmonyos':
      return (
        <svg {...shared}>
          <circle cx="12" cy="9.5" r="5" />
          <path d="M6.5 18.5h11" />
          <path d="M9.2 15.2a4.6 4.6 0 0 0 5.6 0" />
        </svg>
      );
  }
}
