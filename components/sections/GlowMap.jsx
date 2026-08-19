import { useId } from 'react';

/**
 * Stylised glowing landmass illustration used by the "Immediate Workforce"
 * and "India to GCC Corridor" sections.
 *
 * This is a deliberate approximation, not a traced map: the reference
 * artwork is a detailed glowing-outline map of the GCC (and, in the
 * corridor variant, India), and neither export was recoverable as a file
 * from the pasted images. Redrawing real political borders by hand in SVG
 * at this size would not read as more accurate than an honest abstraction,
 * so this renders a soft glowing blob with connection nodes and, in the
 * corridor variant, a second blob linked by a dashed flight path — the same
 * visual language (dark ground, cyan glow, pulsing dots, dotted routes)
 * without claiming geographic precision.
 */
export default function GlowMap({ variant = 'gcc' }) {
  const glowId = useId();
  const nodes = [
    [138, 34],
    [158, 40],
    [152, 60],
    [144, 52],
  ];

  return (
    <svg viewBox="0 0 220 140" width="100%" height="100%" aria-hidden="true" focusable="false">
      <defs>
        <filter id={glowId} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="2.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {variant === 'corridor' ? (
        <>
          {/* India, roughly */}
          <path
            d="M28 18c8-4 16-3 20 4 3 5 1 11 5 15 3 3 2 8-1 12-4 6-3 14-8 19-4 4-10 3-13-2-4-6-6-14-6-22 0-10 -1-20 3-26Z"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="1.4"
            filter={`url(#${glowId})`}
          />
          {/* Flight path */}
          <path
            d="M52 38c26 6 46 10 66 18"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="1.1"
            strokeDasharray="1 5"
            strokeLinecap="round"
          />
        </>
      ) : null}

      {/* GCC, roughly */}
      <path
        d="M126 24c10-3 22-2 30 5 6 5 6 13 12 17 5 3 5 10 0 14-6 5-8 13-16 16-9 4-20 2-26-5-5-6-4-14-9-19-5-5-4-13 1-18 2-3 5-8 8-10Z"
        fill="none"
        stroke="#38bdf8"
        strokeWidth="1.4"
        filter={`url(#${glowId})`}
      />

      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.8" fill="#7dd3fc" filter={`url(#${glowId})`} />
      ))}
      <path
        d="M138 44 158 40M138 44 152 60M158 40 152 60"
        fill="none"
        stroke="#38bdf8"
        strokeWidth="0.7"
        opacity="0.6"
      />

      {variant === 'gcc' ? (
        <text x="182" y="30" fontSize="7" fill="#38bdf8" fontWeight="700" letterSpacing="0.5">
          GCC
        </text>
      ) : (
        <text x="196" y="26" fontSize="7" fill="#38bdf8" fontWeight="700" letterSpacing="0.5">
          GCC
        </text>
      )}
    </svg>
  );
}
