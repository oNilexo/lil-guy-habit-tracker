// Backgrounds for the pet's room. Each fills a 600x360 picture.
// The id matches the item id in mock/items.json; anything unknown falls back to the cozy room.

function Room() {
  return (
    <>
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffeede" />
          <stop offset="1" stopColor="#ffd9e6" />
        </linearGradient>
      </defs>
      <rect width="600" height="360" fill="url(#wall)" />
      <rect y="262" width="600" height="98" fill="#e6b987" />
      <path d="M0 290 H600 M0 322 H600 M130 262 V360 M330 262 V360 M500 290 V360" stroke="#cf9f6c" strokeWidth="3" />
      <rect y="258" width="600" height="8" fill="#d79e6a" />
      {/* window */}
      <rect x="54" y="48" width="146" height="116" rx="14" fill="#bfe6ff" stroke="#fff" strokeWidth="10" />
      <path d="M127 48 V164 M54 106 H200" stroke="#fff" strokeWidth="7" />
      <ellipse cx="96" cy="78" rx="26" ry="10" fill="#fff" opacity="0.9" />
      <ellipse cx="160" cy="132" rx="24" ry="9" fill="#fff" opacity="0.9" />
      {/* picture frame */}
      <rect x="400" y="60" width="96" height="72" rx="8" fill="#fff" stroke="#c9a27a" strokeWidth="8" />
      <circle cx="430" cy="88" r="10" fill="#ffd34d" />
      <path d="M408 126 l26 -26 l18 18 l14 -12 l22 20 z" fill="#7bd6a8" />
      {/* plant */}
      <path d="M512 262 h46 l-6 -48 h-34z" fill="#c76a4a" />
      <path d="M535 216 C520 190 500 190 494 168 C516 170 530 188 535 216z M535 216 C545 186 566 182 574 160 C552 166 540 190 535 216z M535 216 C535 188 540 168 532 148 C522 172 528 194 535 216z" fill="#4fcf9b" />
      {/* rug */}
      <ellipse cx="300" cy="316" rx="170" ry="30" fill="#ff9ec4" opacity="0.55" />
      <ellipse cx="300" cy="316" rx="120" ry="20" fill="#ffd0e2" opacity="0.7" />
    </>
  );
}

function Beach() {
  return (
    <>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6cc7ff" />
          <stop offset="1" stopColor="#d9f3ff" />
        </linearGradient>
        <linearGradient id="sand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe9b5" />
          <stop offset="1" stopColor="#ffd88a" />
        </linearGradient>
      </defs>
      <rect width="600" height="360" fill="url(#sky)" />
      <circle cx="492" cy="76" r="62" fill="#fff3b0" opacity="0.5" />
      <circle cx="492" cy="76" r="38" fill="#ffd34d" />
      <ellipse cx="150" cy="70" rx="52" ry="16" fill="#fff" opacity="0.95" />
      <ellipse cx="190" cy="60" rx="34" ry="14" fill="#fff" opacity="0.95" />
      <ellipse cx="330" cy="110" rx="44" ry="12" fill="#fff" opacity="0.9" />
      <rect y="178" width="600" height="84" fill="#34aee6" />
      <path d="M0 200 q25 -12 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0" fill="none" stroke="#8fdcff" strokeWidth="4" strokeLinecap="round" />
      <path d="M0 226 q25 -12 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0" fill="none" stroke="#8fdcff" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
      <path d="M0 256 Q300 232 600 256 V360 H0z" fill="url(#sand)" />
      <path d="M0 262 Q300 240 600 262" fill="none" stroke="#fff" strokeWidth="6" opacity="0.8" />
      {/* palm tree */}
      <path d="M76 330 C84 270 80 230 98 170" fill="none" stroke="#a8683a" strokeWidth="14" strokeLinecap="round" />
      <path d="M98 170 C70 150 40 160 24 184 C56 170 78 172 98 170z M98 170 C118 140 150 140 172 156 C140 150 118 158 98 170z M98 170 C92 138 108 112 132 108 C112 128 106 148 98 170z M98 170 C74 140 56 120 30 120 C60 130 78 146 98 170z" fill="#34c48a" />
      <circle cx="94" cy="176" r="6" fill="#8a5a30" />
      <circle cx="106" cy="178" r="6" fill="#8a5a30" />
      {/* shells and a towel */}
      <path d="M470 318 l22 -4 l-4 28 l-22 4z" fill="#ff7b86" />
      <path d="M472 322 l18 -3 M470 330 l18 -3" stroke="#fff" strokeWidth="3" />
      <circle cx="400" cy="334" r="7" fill="#ffc2d6" />
      <circle cx="540" cy="300" r="6" fill="#fff" />
    </>
  );
}

function SnowForest() {
  const pine = (x, y, s) => (
    <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-5" y="40" width="10" height="22" fill="#6b4a3a" />
      <polygon points="0,-40 -28,2 28,2" fill="#2f7d6b" />
      <polygon points="0,-18 -36,30 36,30" fill="#2a6f60" />
      <polygon points="0,-40 -10,-26 10,-26" fill="#f4fbff" />
      <polygon points="0,-18 -14,-4 14,-4" fill="#f4fbff" />
    </g>
  );
  const flakes = [[60, 30], [140, 90], [230, 20], [320, 70], [410, 30], [520, 100], [570, 50], [190, 150], [470, 160], [90, 200]];
  const stars = [[40, 24], [120, 56], [260, 36], [350, 22], [430, 70], [560, 28]];
  return (
    <>
      <defs>
        <linearGradient id="night" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b2750" />
          <stop offset="1" stopColor="#4a5aa8" />
        </linearGradient>
      </defs>
      <rect width="600" height="360" fill="url(#night)" />
      {stars.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="2" fill="#fff" opacity="0.9" />
      ))}
      <circle cx="500" cy="64" r="30" fill="#fff6d6" />
      <circle cx="512" cy="56" r="26" fill="#2a3870" opacity="0.35" />
      {pine(70, 214, 1.5)}
      {pine(160, 236, 1.1)}
      {pine(470, 220, 1.4)}
      {pine(556, 238, 1)}
      <path d="M0 262 Q150 236 300 258 T600 252 V360 H0z" fill="#f4fbff" />
      <path d="M0 300 Q200 276 400 298 T600 292 V360 H0z" fill="#e3f1fb" />
      {flakes.map(([x, y], i) => (
        <circle key={i} className="flake" style={{ animationDelay: `${i * 0.45}s` }} cx={x} cy={y} r="3.500" fill="#fff" />
      ))}
    </>
  );
}

export default function Scene({ id }) {
  return (
    <svg className="scene" viewBox="0 0 600 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {id === "beach-background" ? <Beach /> : id === "snow-forest" ? <SnowForest /> : <Room />}
    </svg>
  );
}
