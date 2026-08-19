import { useId } from 'react';

/**
 * Three filled illustration icons for the Challenge panel — employer avatar,
 * mission gear, candidate avatar. These are deliberately not part of the
 * shared line-icon set in components/ui/Icon.jsx: everywhere else on the
 * page uses a single-colour stroke icon that inherits `currentColor`, but
 * the prototype's challenge panel uses small multicolour flat illustrations,
 * so they get their own gradient fills instead of following that contract.
 *
 * Gradient ids use React's useId rather than a module-level counter — a
 * counter would keep incrementing across server requests (Node caches the
 * module), producing a different id on the server than on the client and
 * triggering a hydration mismatch.
 */

export function EmployerAvatar({ size = 48 }) {
  const id = useId();
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffb37a" />
          <stop offset="100%" stopColor="#ff7a3d" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="23" fill={`url(#${id})`} />
      <circle cx="24" cy="19" r="8" fill="#7a3b1e" />
      <path d="M9 41c1-8 7-13 15-13s14 5 15 13Z" fill="#7a3b1e" />
      <rect x="16.5" y="17" width="6" height="3.2" rx="1.4" fill="#fff" opacity="0.85" />
      <rect x="25.5" y="17" width="6" height="3.2" rx="1.4" fill="#fff" opacity="0.85" />
      <path d="M22.5 18.6h3" stroke="#fff" strokeWidth="1.2" opacity="0.85" />
    </svg>
  );
}

export function CandidateAvatar({ size = 48 }) {
  const id = useId();
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9fc4ff" />
          <stop offset="100%" stopColor="#3f7fe0" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="23" fill={`url(#${id})`} />
      <circle cx="24" cy="19" r="8" fill="#1c2b52" />
      <path d="M9 41c1-8 7-13 15-13s14 5 15 13Z" fill="#1c2b52" />
    </svg>
  );
}

export function MissionGear({ size = 48 }) {
  const id = useId();
  const teeth = Array.from({ length: 8 }, (_, i) => (i * 360) / 8);
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a855f7" />
          <stop offset="50%" stopColor="#ec4899" />
          <stop offset="100%" stopColor="#f97316" />
        </linearGradient>
      </defs>
      <g fill={`url(#${id})`}>
        {teeth.map((deg) => (
          <rect key={deg} x="21.5" y="2" width="5" height="10" rx="1.8" transform={`rotate(${deg} 24 24)`} />
        ))}
        <circle cx="24" cy="24" r="14" />
      </g>
      <circle cx="24" cy="24" r="8.5" fill="#fff" />
      <path
        d="M24 18.5 26 22.4 30 23 27 26 27.8 30 24 28 20.2 30 21 26 18 23 22 22.4Z"
        fill="#f59e0b"
      />
    </svg>
  );
}
