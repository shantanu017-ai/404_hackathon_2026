/**
 * The counter vignette: a sealed envelope, a striker string and a brass lamp.
 * Pure SVG so it stays crisp, animatable by id, and cheap on a slow connection.
 */
export function CounterScene() {
  return (
    <svg
      viewBox="14 160 592 352"
      role="img"
      aria-label="A sealed envelope on the bureau counter, tied with string, beside a brass desk lamp."
      className="h-auto w-full select-none"
    >
      <defs>
        <linearGradient id="brass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c4854f" />
          <stop offset="1" stopColor="#8a5236" />
        </linearGradient>
        <radialGradient id="lampGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffd9a0" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ffd9a0" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="waxFill" cx="36%" cy="30%" r="78%">
          <stop offset="0" stopColor="#c88286" />
          <stop offset="1" stopColor="#94525a" />
        </radialGradient>
        <linearGradient id="paperFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fdf8ef" />
          <stop offset="1" stopColor="#f6eedf" />
        </linearGradient>
      </defs>

      {/* counter */}
      <rect x="0" y="352" width="620" height="168" fill="#e9dcc7" />
      <rect x="0" y="352" width="620" height="2.5" fill="#dccbab" />
      <rect x="0" y="354.5" width="620" height="24" fill="#e3d4ba" opacity="0.5" />
      <ellipse cx="300" cy="378" rx="188" ry="16" fill="#2a211c" opacity="0.07" />

      {/* lamp */}
      <g id="lamp">
        <ellipse cx="538" cy="366" rx="50" ry="10" fill="#8a5236" opacity="0.35" />
        <ellipse cx="538" cy="362" rx="50" ry="10" fill="url(#brass)" />
        <rect x="533" y="266" width="10" height="96" rx="5" fill="url(#brass)" />
        <g id="lamp-shade">
          <path d="M496 266 L580 266 L563 212 L513 212 Z" fill="url(#brass)" />
          <path d="M513 212 L563 212 L557 199 L519 199 Z" fill="#a9673f" />
          <circle id="lamp-glow" cx="538" cy="270" r="26" fill="url(#lampGlow)" />
        </g>
        <circle cx="538" cy="267" r="9" fill="url(#brass)" />
        <circle cx="538" cy="267" r="4" fill="#e9c79c" opacity="0.85" />
      </g>

      <g id="envelope" transform="rotate(-2 300 280)">
        {/* body */}
        <rect
          x="118"
          y="166"
          width="364"
          height="204"
          rx="3"
          fill="url(#paperFill)"
          stroke="#cdbb9f"
          strokeWidth="1.2"
        />
        {/* flap */}
        <path
          id="envelope-flap"
          d="M118 166 L300 292 L482 166"
          fill="#f8f1e3"
          stroke="#cdbb9f"
          strokeWidth="1.2"
        />
        {/* lower folds */}
        <path d="M118 370 L266 274" stroke="#d8c7ab" strokeWidth="1" fill="none" />
        <path d="M482 370 L334 274" stroke="#d8c7ab" strokeWidth="1" fill="none" />

        {/* stamp */}
        <g>
          <rect
            x="396"
            y="186"
            width="50"
            height="60"
            fill="#f1e7d3"
            stroke="#c3ae8f"
            strokeDasharray="3 2.5"
          />
          <text
            x="421"
            y="212"
            textAnchor="middle"
            fontSize="7.5"
            letterSpacing="1.1"
            fill="#9a5b3c"
          >
            BUREAU
          </text>
          <text
            x="421"
            y="230"
            textAnchor="middle"
            fontSize="12"
            fill="#592a35"
            className="font-display"
          >
            404
          </text>
        </g>

        {/* string */}
        <path
          d="M118 258 Q236 244 300 292"
          stroke="#b99b74"
          strokeWidth="1.3"
          fill="none"
        />
        <path
          d="M482 258 Q364 244 300 292"
          stroke="#b99b74"
          strokeWidth="1.3"
          fill="none"
        />

        {/* wax seal */}
        <g id="seal">
          <circle id="seal-heat" cx="300" cy="292" r="42" />
          <circle cx="300" cy="292" r="35" fill="url(#waxFill)" />
          <circle
            cx="300"
            cy="292"
            r="27"
            fill="none"
            stroke="#8e5257"
            strokeWidth="1"
            opacity="0.75"
          />
          <text
            x="300"
            y="299"
            textAnchor="middle"
            fontSize="18"
            fill="#f4ede1"
            className="font-display"
          >
            404
          </text>
        </g>
      </g>

      {/* chalked counter label */}
      <text
        x="24"
        y="470"
        fontSize="9.5"
        letterSpacing="2.6"
        fill="#9a5b3c"
        opacity="0.55"
      >
        UNDELIVERABLE · HELD FOR OCCUPANT
      </text>
      <line
        x1="24"
        y1="482"
        x2="252"
        y2="482"
        stroke="#9a5b3c"
        strokeOpacity="0.3"
        strokeDasharray="4 4"
      />
    </svg>
  );
}