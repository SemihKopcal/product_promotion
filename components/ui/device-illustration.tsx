import { cn } from "@/lib/utils";

/**
 * Stylized medical-tech illustration of the Hilotherm cooling unit + cart.
 * Used as a graceful fallback until a real product photo is dropped at
 * /public/assets/hilotherm.jpg.
 */
export function DeviceIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 460"
      className={cn("h-full w-full", className)}
      role="img"
      aria-label="Hilotherm soğutma terapi cihazı ve medikal araba"
    >
      <defs>
        <linearGradient id="unit" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFD23F" />
          <stop offset="100%" stopColor="#F5C518" />
        </linearGradient>
        <linearGradient id="cart" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E7EDF3" />
        </linearGradient>
        <linearGradient id="mask" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3CA3DD" />
          <stop offset="100%" stopColor="#0E6BA8" />
        </linearGradient>
      </defs>

      {/* pole + IV hook */}
      <line x1="96" y1="40" x2="96" y2="150" stroke="#AEBDCC" strokeWidth="4" strokeLinecap="round" />
      <path d="M96 40 q0 -14 16 -14" fill="none" stroke="#AEBDCC" strokeWidth="4" strokeLinecap="round" />

      {/* cooling mask */}
      <path
        d="M120 70 q46 -34 82 4 q18 22 4 52 q-40 26 -78 2 q-22 -30 -8 -60 Z"
        fill="url(#mask)"
      />
      <path d="M132 78 q40 -22 66 8" fill="none" stroke="#A5D8F3" strokeWidth="3" opacity="0.7" />
      {/* tubing from mask to unit */}
      <path
        d="M196 128 q40 26 20 70"
        fill="none"
        stroke="#3CA3DD"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* unit body */}
      <rect x="120" y="196" width="150" height="86" rx="12" fill="url(#unit)" />
      <rect x="120" y="196" width="150" height="86" rx="12" fill="none" stroke="#D9A400" strokeWidth="1.5" />
      {/* display */}
      <rect x="184" y="212" width="52" height="26" rx="5" fill="#0B1622" />
      <text x="210" y="230" textAnchor="middle" fontSize="14" fill="#FFD23F" fontFamily="monospace">
        15°
      </text>
      {/* vents */}
      {[248, 254, 260].map((x) => (
        <line key={x} x1={x} y1="250" x2={x} y2="272" stroke="#D9A400" strokeWidth="2" opacity="0.7" />
      ))}

      {/* cart top */}
      <rect x="96" y="286" width="188" height="26" rx="6" fill="url(#cart)" stroke="#D2DCE6" strokeWidth="1.5" />
      <rect x="104" y="292" width="120" height="6" rx="3" fill="#1B87C9" opacity="0.25" />

      {/* cart frame */}
      <rect x="108" y="312" width="8" height="120" rx="3" fill="#E7EDF3" stroke="#D2DCE6" />
      <rect x="264" y="312" width="8" height="120" rx="3" fill="#E7EDF3" stroke="#D2DCE6" />
      {/* shelves */}
      <rect x="104" y="356" width="176" height="12" rx="4" fill="url(#cart)" stroke="#D2DCE6" strokeWidth="1.5" />
      <rect x="104" y="410" width="176" height="14" rx="4" fill="url(#cart)" stroke="#D2DCE6" strokeWidth="1.5" />
      {/* handle */}
      <path d="M284 320 q22 8 0 40" fill="none" stroke="#3CA3DD" strokeWidth="5" strokeLinecap="round" />

      {/* wheels */}
      {[120, 264].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="438" r="12" fill="#F4F7FA" stroke="#AEBDCC" strokeWidth="3" />
          <circle cx={cx} cy="438" r="4" fill="#7E90A3" />
        </g>
      ))}
    </svg>
  );
}
