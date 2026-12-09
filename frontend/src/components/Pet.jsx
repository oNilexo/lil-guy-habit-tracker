import { BowTie, PartyHat, Sunglasses } from "./Cosmetics";

const BODY = { HAPPY: "#ff9ec4", HUNGRY: "#f5b0bf", SICK: "#b9d9a2" };
const BELLY = { HAPPY: "#ffe3ee", HUNGRY: "#fff0f2", SICK: "#e8f5da" };
const INK = "#3b2f4a";

// Lil Guy, drawn in SVG. Face and animation change with his status.
export default function Pet({ status = "HAPPY", working = false, equipped = [], width = "100%" }) {
  const has = (id) => equipped.includes(id);
  const body = BODY[status] ?? BODY.HAPPY;
  const belly = BELLY[status] ?? BELLY.HAPPY;

  return (
    <svg viewBox="0 0 200 200" width={width} className={`pet pet-${status.toLowerCase()}`} role="img" aria-label={`Lil Guy is ${status.toLowerCase()}`}>
      <ellipse cx="100" cy="184" rx="54" ry="9" fill="rgba(60,30,80,0.16)" />

      {/* feet and arms */}
      <ellipse cx="74" cy="173" rx="17" ry="10" fill={body} />
      <ellipse cx="126" cy="173" rx="17" ry="10" fill={body} />
      <ellipse className="arm arm-left" cx="38" cy="122" rx="12" ry="19" fill={body} transform="rotate(20 38 122)" />
      <ellipse className="arm arm-right" cx="162" cy="122" rx="12" ry="19" fill={body} transform="rotate(-20 162 122)" />

      {/* ears */}
      <circle cx="58" cy="68" r="16" fill={body} />
      <circle cx="142" cy="68" r="16" fill={body} />
      <circle cx="58" cy="68" r="8" fill={belly} />
      <circle cx="142" cy="68" r="8" fill={belly} />

      {/* body and belly */}
      <ellipse cx="100" cy="115" rx="66" ry="60" fill={body} />
      <ellipse cx="100" cy="138" rx="38" ry="28" fill={belly} />

      {/* cheeks */}
      {status !== "SICK" && (
        <>
          <circle cx="64" cy="128" r="9" fill="#ff6fa3" opacity="0.45" />
          <circle cx="136" cy="128" r="9" fill="#ff6fa3" opacity="0.45" />
        </>
      )}
      {status === "SICK" && (
        <>
          <circle cx="64" cy="128" r="9" fill="#6fb44f" opacity="0.45" />
          <circle cx="136" cy="128" r="9" fill="#6fb44f" opacity="0.45" />
        </>
      )}

      {/* eyes */}
      {status === "SICK" ? (
        <g stroke={INK} strokeWidth="4.500" strokeLinecap="round">
          <path d="M70 100 l16 16 M86 100 l-16 16" />
          <path d="M114 100 l16 16 M130 100 l-16 16" />
        </g>
      ) : (
        <g>
          <g className="eye">
            <circle cx="78" cy={working ? 110 : 108} r="9" fill={INK} />
            <circle cx="81" cy={working ? 107 : 105} r="3" fill="#fff" />
          </g>
          <g className="eye">
            <circle cx="122" cy={working ? 110 : 108} r="9" fill={INK} />
            <circle cx="125" cy={working ? 107 : 105} r="3" fill="#fff" />
          </g>
        </g>
      )}

      {/* brows when hungry */}
      {status === "HUNGRY" && (
        <g stroke={INK} strokeWidth="4" strokeLinecap="round">
          <path d="M68 90 L88 96" />
          <path d="M132 90 L112 96" />
        </g>
      )}

      {/* mouth */}
      {status === "HAPPY" && <path d="M85 124 Q100 142 115 124" fill="#ffe3ee" stroke={INK} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />}
      {status === "HUNGRY" && <path d="M88 134 Q100 124 112 134" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />}
      {status === "SICK" && <path d="M82 134 q6 -7 12 0 t12 0 t12 0" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />}

      {/* sweat drop */}
      {status !== "HAPPY" && <path className="sweat" d="M150 84 q8 12 0 18 q-8 -6 0 -18z" fill="#7cd0ff" />}

      {/* clothes */}
      {has("bow-tie") && <BowTie />}
      {has("sunglasses") && <Sunglasses />}
      {has("party-hat") && <PartyHat />}

      {/* studying */}
      {working && (
        <g>
          <path d="M62 164 L100 170 L138 164 L138 186 L100 192 L62 186z" fill="#5ab8ff" stroke="#2f7fc4" strokeWidth="3" strokeLinejoin="round" />
          <path d="M100 170 V192" stroke="#2f7fc4" strokeWidth="3" />
          <path d="M70 172 L94 176 M70 179 L94 183 M130 172 L106 176 M130 179 L106 183" stroke="#fff" strokeWidth="2.500" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}
