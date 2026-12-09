// Pieces of clothing, drawn in the pet's 200x200 coordinate space.
// Pet.jsx places them on the pet; ItemArt shows them on their own in the shop.

export function PartyHat() {
  return (
    <g transform="rotate(-8 100 62)">
      <polygon points="100,12 76,64 124,64" fill="#7c5cff" />
      <polygon points="100,12 90,34 110,34" fill="#9b82ff" />
      <path d="M85 46 L115 46 M80 56 L120 56" stroke="#ffd34d" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="100" cy="64" rx="27" ry="5" fill="#5a43d6" />
      <circle cx="100" cy="12" r="8" fill="#ffd34d" />
    </g>
  );
}

export function Sunglasses() {
  return (
    <g>
      <rect x="58" y="96" width="38" height="25" rx="10" fill="#27223a" />
      <rect x="104" y="96" width="38" height="25" rx="10" fill="#27223a" />
      <path d="M96 105 h8" stroke="#27223a" strokeWidth="4" />
      <path d="M62 102 l10 -2 M108 102 l10 -2" stroke="#8f86b8" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

export function BowTie() {
  return (
    <g>
      <polygon points="100,152 76,140 76,164" fill="#e63946" />
      <polygon points="100,152 124,140 124,164" fill="#e63946" />
      <polygon points="100,152 82,146 82,150" fill="#ff7b86" />
      <rect x="93" y="145" width="14" height="14" rx="5" fill="#b3202c" />
    </g>
  );
}

// A little picture of an item for the shop and inventory cards.
export function ItemArt({ id, size = 84 }) {
  const parts = {
    "party-hat": { node: <PartyHat />, box: "50 0 100 76" },
    sunglasses: { node: <Sunglasses />, box: "50 88 100 40" },
    "bow-tie": { node: <BowTie />, box: "64 132 72 40" },
  };
  const part = parts[id];
  if (!part) return <GiftFallback size={size} />;
  return (
    <svg viewBox={part.box} width={size} height={size} aria-hidden="true">
      {part.node}
    </svg>
  );
}

function GiftFallback({ size }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <rect x="3" y="9" width="18" height="12" rx="2" fill="#ff8fb8" />
      <path d="M12 9v12" stroke="#fff" strokeWidth="2.500" />
      <path d="M12 9c-4-1-5-5-2.500-5S12 7 12 9zM12 9c4-1 5-5 2.500-5S12 7 12 9z" fill="#ffd34d" />
    </svg>
  );
}
