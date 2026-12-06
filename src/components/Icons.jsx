import React from 'react';

const Svg = ({ size = 24, children, className = '', strokeWidth = 1.8, ...rest }) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="none"
    height={size}
    viewBox="0 0 24 24"
    width={size}
    xmlns="http://www.w3.org/2000/svg"
    {...rest}
  >
    <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}>
      {children}
    </g>
  </svg>
);

export const UiMark = ({ size = 24, className = '' }) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="none"
    height={size}
    viewBox="0 0 24 24"
    width={size}
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect fill="currentColor" height="8" rx="2.2" width="8" x="3" y="3" />
    <rect fill="currentColor" height="8" opacity=".55" rx="2.2" width="8" x="13" y="3" />
    <rect fill="currentColor" height="8" opacity=".55" rx="2.2" width="8" x="3" y="13" />
    <rect fill="currentColor" height="8" opacity=".92" rx="2.2" width="8" x="13" y="13" />
  </svg>
);

export const ArrowRight = (p) => (
  <Svg {...p}>
    <path d="M4 12h15" />
    <path d="m14 7 5 5-5 5" />
  </Svg>
);

export const ArrowUpRight = (p) => (
  <Svg {...p}>
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </Svg>
);

export const ArrowDown = (p) => (
  <Svg {...p}>
    <path d="M12 4v15" />
    <path d="m7 14 5 5 5-5" />
  </Svg>
);

export const ChevronRight = (p) => (
  <Svg {...p}>
    <path d="m9 5 7 7-7 7" />
  </Svg>
);

export const ChevronDown = (p) => (
  <Svg {...p}>
    <path d="m5 9 7 7 7-7" />
  </Svg>
);

export const Copy = (p) => (
  <Svg {...p}>
    <rect height="12" rx="2.2" width="12" x="8" y="8" />
    <path d="M16 8V6.2A2.2 2.2 0 0 0 13.8 4H6.2A2.2 2.2 0 0 0 4 6.2v7.6A2.2 2.2 0 0 0 6.2 16H8" />
  </Svg>
);

export const Check = (p) => (
  <Svg {...p}>
    <path d="m4.5 12.5 5 5 10-11" />
  </Svg>
);

export const CheckCircle = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="m8 12.2 2.6 2.6 5.6-6" />
  </Svg>
);

export const Sun = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" />
  </Svg>
);

export const Moon = (p) => (
  <Svg {...p}>
    <path d="M20.4 14.2A8.4 8.4 0 0 1 9.8 3.6 8.5 8.5 0 1 0 20.4 14.2Z" />
  </Svg>
);

export const Menu = (p) => (
  <Svg {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Svg>
);

export const Close = (p) => (
  <Svg {...p}>
    <path d="m6 6 12 12M18 6 6 18" />
  </Svg>
);

export const Search = (p) => (
  <Svg {...p}>
    <circle cx="10.8" cy="10.8" r="6.3" />
    <path d="m16 16 4 4" />
  </Svg>
);

export const MapPin = (p) => (
  <Svg {...p}>
    <path d="M19 10c0 5.3-7 11-7 11S5 15.3 5 10a7 7 0 1 1 14 0Z" />
    <circle cx="12" cy="10" r="2.4" />
  </Svg>
);

export const Calendar = (p) => (
  <Svg {...p}>
    <rect height="15" rx="2.5" width="16" x="4" y="5.5" />
    <path d="M8 3v4M16 3v4M4 10h16" />
  </Svg>
);

export const Heart = (p) => (
  <Svg {...p}>
    <path d="M20.4 8.8c0 5.1-8.4 10.1-8.4 10.1S3.6 13.9 3.6 8.8A4.4 4.4 0 0 1 12 6.2a4.4 4.4 0 0 1 8.4 2.6Z" />
  </Svg>
);

export const Home = (p) => (
  <Svg {...p}>
    <path d="m4 10 8-6 8 6v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19v-9Z" />
    <path d="M9.5 20v-6h5v6" />
  </Svg>
);

export const Compass = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="m15.8 8.2-2.1 5.5-5.5 2.1 2.1-5.5 5.5-2.1Z" />
  </Svg>
);

export const User = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
  </Svg>
);

export const Music = (p) => (
  <Svg {...p}>
    <path d="M9 18V6l11-2v12" />
    <circle cx="6" cy="18" r="3" />
    <circle cx="17" cy="16" r="3" />
  </Svg>
);

export const Sparkles = (p) => (
  <Svg {...p}>
    <path d="M12 3c.4 3.8 2.2 5.6 6 6-3.8.4-5.6 2.2-6 6-.4-3.8-2.2-5.6-6-6 3.8-.4 5.6-2.2 6-6Z" />
    <path d="M19 15c.2 1.7 1 2.5 2.7 2.7-1.7.2-2.5 1-2.7 2.7-.2-1.7-1-2.5-2.7-2.7 1.7-.2 2.5-1 2.7-2.7Z" />
  </Svg>
);

export const Layers = (p) => (
  <Svg {...p}>
    <path d="m12 3 9 5-9 5-9-5 9-5Z" />
    <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
  </Svg>
);

export const Smartphone = (p) => (
  <Svg {...p}>
    <rect height="18" rx="3" width="11" x="6.5" y="3" />
    <path d="M10 6h4M11 18h2" />
  </Svg>
);

export const Code = (p) => (
  <Svg {...p}>
    <path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14" />
  </Svg>
);

export const Palette = (p) => (
  <Svg {...p}>
    <path d="M12 3a9 9 0 0 0 0 18h1.4a1.8 1.8 0 0 0 1.1-3.2 1.8 1.8 0 0 1 1.1-3.2h1.7A3.7 3.7 0 0 0 21 10.9 8.1 8.1 0 0 0 12 3Z" />
    <circle cx="7.5" cy="10" r=".8" fill="currentColor" stroke="none" />
    <circle cx="10" cy="6.8" r=".8" fill="currentColor" stroke="none" />
    <circle cx="14.5" cy="7" r=".8" fill="currentColor" stroke="none" />
    <circle cx="17" cy="10.2" r=".8" fill="currentColor" stroke="none" />
  </Svg>
);

export const Zap = (p) => (
  <Svg {...p}>
    <path d="M13 2 4.5 13H11l-1 9 8.5-11H12l1-9Z" />
  </Svg>
);

export const Shield = (p) => (
  <Svg {...p}>
    <path d="M12 3 5 6v5.5c0 4.4 3 7.6 7 9.5 4-1.9 7-5.1 7-9.5V6l-7-3Z" />
    <path d="m9 12 2 2 4-4" />
  </Svg>
);

export const Sliders = (p) => (
  <Svg {...p}>
    <path d="M4 6h7M15 6h5M4 12h2M10 12h10M4 18h9M17 18h3" />
    <circle cx="13" cy="6" r="2" />
    <circle cx="8" cy="12" r="2" />
    <circle cx="15" cy="18" r="2" />
  </Svg>
);

export const Info = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5M12 8h.01" />
  </Svg>
);

export const Package = (p) => (
  <Svg {...p}>
    <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
    <path d="m4.5 7.8 7.5 4.3 7.5-4.3M12 12v9" />
  </Svg>
);

export const Bell = (p) => (
  <Svg {...p}>
    <path d="M18 9a6 6 0 1 0-12 0c0 5-2 6-2 6h16s-2-1-2-6ZM10 19h4" />
  </Svg>
);

export const Send = (p) => (
  <Svg {...p}>
    <path d="m21 3-7.5 18-3.2-7.3L3 10.5 21 3Z" />
    <path d="m10.3 13.7 4.2-4.2" />
  </Svg>
);

export const Play = (p) => (
  <Svg {...p}>
    <path d="M8 5.5v13l10-6.5-10-6.5Z" />
  </Svg>
);

export const Grid = (p) => (
  <Svg {...p}>
    <rect height="6" rx="1.5" width="6" x="4" y="4" />
    <rect height="6" rx="1.5" width="6" x="14" y="4" />
    <rect height="6" rx="1.5" width="6" x="4" y="14" />
    <rect height="6" rx="1.5" width="6" x="14" y="14" />
  </Svg>
);

export const Settings = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.03 1.55V21h-4v-.08A1.7 1.7 0 0 0 8.94 19.4a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.57 15a1.7 1.7 0 0 0-1.55-1.03H3v-4h.08A1.7 1.7 0 0 0 4.6 8.94a1.7 1.7 0 0 0-.34-1.88L4.2 7l2.83-2.83.06.06a1.7 1.7 0 0 0 1.88.34A1.7 1.7 0 0 0 10 3.02V3h4v.08a1.7 1.7 0 0 0 1.03 1.55 1.7 1.7 0 0 0 1.88-.34l.06-.06L19.8 7l-.06.06a1.7 1.7 0 0 0-.34 1.88A1.7 1.7 0 0 0 20.95 10H21v4h-.08A1.7 1.7 0 0 0 19.4 15Z" />
  </Svg>
);

export const Ticket = (p) => (
  <Svg {...p}>
    <path d="M3 9V6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5V9a3 3 0 0 0 0 6v2.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5V15a3 3 0 0 0 0-6Z" />
    <path d="M14 5v2M14 11v2M14 17v2" strokeDasharray="2 2" />
  </Svg>
);

export const Clock = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </Svg>
);

export const Users = (p) => (
  <Svg {...p}>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M3 20a6 6 0 0 1 12 0M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.5a6 6 0 0 1 3 5.5" />
  </Svg>
);

export const Star = (p) => (
  <Svg {...p}>
    <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" />
  </Svg>
);

export const Globe = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
  </Svg>
);

export const Github = ({ size = 24, className = '' }) => (
  <svg aria-hidden="true" className={className} fill="currentColor" height={size} viewBox="0 0 24 24" width={size}>
    <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.05-.01-1.9-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.33 9.33 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.02 10.02 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
  </svg>
);

export const ExternalLink = (p) => (
  <Svg {...p}>
    <path d="M14 4h6v6M20 4 10 14" />
    <path d="M20 14v4.5A1.5 1.5 0 0 1 18.5 20h-13A1.5 1.5 0 0 1 4 18.5v-13A1.5 1.5 0 0 1 5.5 4H10" />
  </Svg>
);

export const Plus = (p) => (
  <Svg {...p}>
    <path d="M12 5v14M5 12h14" />
  </Svg>
);

export const Minus = (p) => (
  <Svg {...p}>
    <path d="M5 12h14" />
  </Svg>
);

export const Wifi = ({ size = 14, className = '' }) => (
  <svg aria-hidden="true" className={className} fill="currentColor" height={size} viewBox="0 0 16 12" width={size}>
    <path d="M8 2.3c2.6 0 5 .95 6.85 2.54l1.15-1.3A11.9 11.9 0 0 0 8 .5 11.9 11.9 0 0 0 0 3.54l1.15 1.3A10.4 10.4 0 0 1 8 2.3Zm0 3.25c1.57 0 3.03.5 4.2 1.36l1.17-1.3A8.3 8.3 0 0 0 8 3.75c-2.05 0-3.95.69-5.37 1.86l1.17 1.3A6.84 6.84 0 0 1 8 5.55Zm0 3.2c.64 0 1.23.16 1.76.44L8 11.25 6.24 9.2c.53-.29 1.12-.45 1.76-.45Z" />
  </svg>
);

export const Battery = ({ size = 24, className = '' }) => (
  <svg aria-hidden="true" className={className} fill="none" height={size / 2.4} viewBox="0 0 25 12" width={size}>
    <rect height="10" opacity=".45" rx="2.2" stroke="currentColor" strokeWidth="1.2" width="21" x=".6" y="1" />
    <rect fill="currentColor" height="6.4" rx="1.2" width="15" x="2.6" y="2.8" />
    <path d="M23.2 4.2v3.6c.8-.2 1.3-.9 1.3-1.8s-.5-1.6-1.3-1.8Z" fill="currentColor" opacity=".55" />
  </svg>
);

export const Signal = ({ size = 16, className = '' }) => (
  <svg aria-hidden="true" className={className} fill="currentColor" height={size / 1.55} viewBox="0 0 18 11" width={size}>
    <rect height="4" opacity=".45" rx="1" width="3" x="0" y="7" />
    <rect height="6" opacity=".65" rx="1" width="3" x="5" y="5" />
    <rect height="8" opacity=".85" rx="1" width="3" x="10" y="3" />
    <rect height="10" rx="1" width="3" x="15" y="1" />
  </svg>
);
