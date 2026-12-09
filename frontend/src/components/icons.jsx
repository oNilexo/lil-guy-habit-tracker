// Small inline SVG icons, so no image files are needed.

function Svg({ size = 20, children }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ flexShrink: 0 }}>
      {children}
    </svg>
  );
}

export const CoinIcon = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="10" fill="#ffd34d" stroke="#e0a100" strokeWidth="2" />
    <circle cx="12" cy="12" r="6" fill="none" stroke="#e0a100" strokeWidth="1.6" />
    <path d="M8 8.5a5 5 0 0 1 3-1.5" stroke="#fff6c9" strokeWidth="1.6" strokeLinecap="round" fill="none" />
  </Svg>
);

export const FoodIcon = (p) => (
  <Svg {...p}>
    <path d="M12 7C9 5 4 7 4 13c0 4 3 8 6 8 1 0 1.500-.5 2-.5s1 .5 2 .5c3 0 6-4 6-8 0-6-5-8-8-6z" fill="#ff6b6b" />
    <path d="M12 7c0-3 2-5 4.500-5 0 3-1.500 5-4.500 5z" fill="#4fcf9b" />
    <path d="M8 11c.5-1 1.500-1.500 2.500-1.500" stroke="#ffb4b4" strokeWidth="1.600" strokeLinecap="round" fill="none" />
  </Svg>
);

export const HomeIcon = (p) => (
  <Svg {...p}>
    <path d="M3 11.500 12 4l9 7.500V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" fill="#ff8fb8" stroke="#c93c76" strokeWidth="1.500" strokeLinejoin="round" />
  </Svg>
);

export const ShopIcon = (p) => (
  <Svg {...p}>
    <path d="M5 8h14l1 12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" fill="#8f7bff" stroke="#5a43d6" strokeWidth="1.500" strokeLinejoin="round" />
    <path d="M9 11V7a3 3 0 0 1 6 0v4" fill="none" stroke="#5a43d6" strokeWidth="1.800" strokeLinecap="round" />
  </Svg>
);

export const InventoryIcon = (p) => (
  <Svg {...p}>
    <rect x="3" y="10" width="18" height="11" rx="2" fill="#ffb454" stroke="#c4761a" strokeWidth="1.500" />
    <path d="M3 10a9 5 0 0 1 18 0z" fill="#ffd08a" stroke="#c4761a" strokeWidth="1.500" strokeLinejoin="round" />
    <rect x="10" y="11" width="4" height="4" rx="1" fill="#ffe9a8" stroke="#c4761a" strokeWidth="1.200" />
  </Svg>
);

export const ClockIcon = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" fill="#fff" stroke="#3b2f4a" strokeWidth="2" />
    <path d="M12 7v5l3.500 2" fill="none" stroke="#3b2f4a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export const CheckIcon = (p) => (
  <Svg {...p}>
    <path d="m5 12.500 4.500 4.500L19 7.500" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export const PlusIcon = (p) => (
  <Svg {...p}>
    <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
  </Svg>
);

export const FastForwardIcon = (p) => (
  <Svg {...p}>
    <path d="M4 6v12l8-6zM12 6v12l8-6z" fill="currentColor" />
  </Svg>
);

export const ResetIcon = (p) => (
  <Svg {...p}>
    <path d="M20 12a8 8 0 1 1-2.500-5.800M20 4v5h-5" fill="none" stroke="currentColor" strokeWidth="2.400" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export const CalendarIcon = (p) => (
  <Svg {...p}>
    <rect x="3" y="5" width="18" height="16" rx="3" fill="#fff" stroke="currentColor" strokeWidth="2" />
    <path d="M3 10h18" stroke="currentColor" strokeWidth="2" />
    <path d="M8 3v4M16 3v4" stroke="currentColor" strokeWidth="2.400" strokeLinecap="round" />
    <circle cx="8.500" cy="14.500" r="1.400" fill="#ff8fb8" />
    <circle cx="12" cy="14.500" r="1.400" fill="#7c5cff" />
    <circle cx="15.500" cy="14.500" r="1.400" fill="#4fcf9b" />
  </Svg>
);

export const GiftIcon = (p) => (
  <Svg {...p}>
    <rect x="3" y="9" width="18" height="12" rx="2" fill="#ff8fb8" />
    <rect x="3" y="9" width="18" height="4" fill="#ffb3cf" />
    <path d="M12 9v12" stroke="#fff" strokeWidth="2.500" />
    <path d="M12 9c-4-1-5-5-2.500-5S12 7 12 9zM12 9c4-1 5-5 2.500-5S12 7 12 9z" fill="#ffd34d" />
  </Svg>
);
