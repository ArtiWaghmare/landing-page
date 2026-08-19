import { useId } from 'react';

/**
 * Glowing green shield-check, matching the trust badge in the prototype.
 * Same rationale as ChallengeIcons/StepIcons: a multicolour illustration
 * rather than a single-stroke line icon, so it carries its own gradient and
 * glow filter instead of following the shared Icon.jsx contract. Ids come
 * from useId so server and client never disagree (see ChallengeIcons.jsx).
 */
export default function ShieldCheck({ size = 64 }) {
  const gradId = useId();
  const glowId = useId();

  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#22c55e" />
          <stop offset="100%" stopColor="#052e16" />
        </linearGradient>
        <filter id={glowId} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="2.4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <path
        d="M32 4 54 12v16c0 15-9.5 26.5-22 32C19.5 54.5 10 43 10 28V12Z"
        fill={`url(#${gradId})`}
        stroke="#22c55e"
        strokeWidth="1.2"
        opacity="0.92"
      />
      <path
        d="m20 32 8.5 8.5L46 22"
        fill="none"
        stroke="#39ff6a"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter={`url(#${glowId})`}
      />
    </svg>
  );
}
