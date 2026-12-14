import { useId } from "react";

/**
 * Logo component - Renders the responsive "GS" developer monogram logo.
 * Designed to scale crisply at any size across all browsers (Chrome, Safari, Firefox, Edge, Mobile).
 *
 * @param {Object} props
 * @param {number|string} [props.size=36] - Size in pixels (or string with units, e.g. "2.5rem")
 * @param {string} [props.className=""] - Additional CSS/Tailwind classes
 * @param {boolean} [props.showText=false] - Whether to display "Gaurav Singh" text next to the monogram
 * @param {boolean} [props.darkMode=false] - Used when showText is true to theme the brand name
 */
export default function Logo({
  size = 36,
  className = "",
  showText = false,
  darkMode = false,
  ...rest
}) {
  const uid = useId().replace(/:/g, "_");

  const bgGradId = `gs-bg-grad-${uid}`;
  const topGlowId = `gs-top-glow-${uid}`;
  const rimBorderId = `gs-rim-border-${uid}`;
  const glyphGradId = `gs-glyph-grad-${uid}`;
  const bracketGradId = `gs-bracket-grad-${uid}`;
  const sparkleGradId = `gs-sparkle-grad-${uid}`;
  const shadowId = `gs-shadow-${uid}`;

  const dimensionStyle =
    typeof size === "number"
      ? { width: `${size}px`, height: `${size}px` }
      : { width: size, height: size };

  const svgElement = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      style={dimensionStyle}
      preserveAspectRatio="xMidYMid meet"
      className={`inline-block shrink-0 select-none ${className}`}
      aria-label="Gaurav Singh Logo"
      role="img"
      {...rest}
    >
      <defs>
        {/* Background Gradient */}
        <linearGradient id={bgGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#DB2777" />
          <stop offset="50%" stopColor="#BE185D" />
          <stop offset="100%" stopColor="#831843" />
        </linearGradient>

        {/* Top Glow Overlay */}
        <radialGradient id={topGlowId} cx="50%" cy="15%" r="75%">
          <stop offset="0%" stopColor="#FBCFE8" stopOpacity="0.32" />
          <stop offset="50%" stopColor="#F472B6" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#BE185D" stopOpacity="0" />
        </radialGradient>

        {/* Premium Glass Rim Border */}
        <linearGradient id={rimBorderId} x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="45%" stopColor="#FBCFE8" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#F472B6" stopOpacity="0.16" />
        </linearGradient>

        {/* Monogram Glyph Fill Gradient */}
        <linearGradient id={glyphGradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#FFF1F6" />
        </linearGradient>

        {/* Code Bracket Gradient */}
        <linearGradient id={bracketGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FBCFE8" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#F9A8D4" stopOpacity="0.78" />
        </linearGradient>

        {/* Sparkle Star Accent Gradient */}
        <linearGradient id={sparkleGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF1F5" />
          <stop offset="100%" stopColor="#F9A8D4" />
        </linearGradient>

        {/* Drop Shadow Filter for Depth */}
        <filter id={shadowId} x="-10%" y="-10%" width="125%" height="125%">
          <feDropShadow
            dx="0"
            dy="8"
            stdDeviation="12"
            floodColor="#2D0718"
            floodOpacity="0.45"
          />
        </filter>
      </defs>

      {/* Base Squircle Container */}
      <rect x="12" y="12" width="488" height="488" rx="116" fill={`url(#${bgGradId})`} />
      <rect x="12" y="12" width="488" height="488" rx="116" fill={`url(#${topGlowId})`} />
      <rect
        x="12"
        y="12"
        width="488"
        height="488"
        rx="116"
        fill="none"
        stroke={`url(#${rimBorderId})`}
        strokeWidth="7"
      />

      {/* Code Accent Brackets: < and > */}
      <path
        d="M 72 216 L 42 256 L 72 296"
        stroke={`url(#${bracketGradId})`}
        strokeWidth="18"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M 440 216 L 470 256 L 440 296"
        stroke={`url(#${bracketGradId})`}
        strokeWidth="18"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Monogram Group with 3D Shadow */}
      <g filter={`url(#${shadowId})`}>
        {/* Letter G */}
        <path
          d="M 234 186
             C 218 152 188 138 154 138
             C 106 138 82 180 82 256
             C 82 332 106 374 154 374
             C 198 374 230 342 234 294
             L 234 252
             L 164 252
             L 164 286
             L 198 286
             C 194 316 178 338 154 338
             C 126 338 118 306 118 256
             C 118 206 126 174 154 174
             C 174 174 192 184 204 204
             Z"
          fill={`url(#${glyphGradId})`}
        />

        {/* Letter S */}
        <path
          d="M 374 186
             C 360 154 334 138 298 138
             C 256 138 238 168 238 206
             C 238 244 266 262 300 274
             C 334 286 352 300 352 324
             C 352 344 334 354 304 354
             C 270 354 250 334 246 304
             L 212 308
             C 218 350 248 374 304 374
             C 356 374 388 348 388 318
             C 388 274 356 256 322 244
             C 292 234 274 224 274 202
             C 274 186 288 174 308 174
             C 330 174 346 186 354 204
             Z"
          fill={`url(#${glyphGradId})`}
        />
      </g>

      {/* Tech Accent: 4-Pointed Sparkle Star (Top Right) */}
      <path
        d="M 406 92 Q 406 114 428 114 Q 406 114 406 136 Q 406 114 384 114 Q 406 114 406 92 Z"
        fill={`url(#${sparkleGradId})`}
      />
      <circle cx="406" cy="114" r="4.5" fill="#FFFFFF" opacity="0.95" />
    </svg>
  );

  if (!showText) {
    return svgElement;
  }

  return (
    <div className="inline-flex items-center gap-2.5">
      {svgElement}
      <span
        className={`text-base font-extrabold tracking-tight transition-colors ${
          darkMode ? "text-white" : "text-[#171721]"
        }`}
      >
        Gaurav Singh
      </span>
    </div>
  );
}
