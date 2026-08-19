import { useId } from 'react';

/**
 * Seven filled illustration icons for the "How Jobzshala Works" flow, one
 * per hiring stage. Same rationale as ChallengeIcons.jsx: the prototype uses
 * small multicolour flat art here, not the single-colour stroke icons used
 * elsewhere on the page, so these carry their own gradients rather than
 * following the shared Icon.jsx contract. Gradient ids use useId so the
 * server and client never disagree on the id (a module-level counter would
 * keep climbing across requests, since Node caches the module).
 */
export default function StepIcon({ id, size = 40 }) {
  const gid = useId();

  switch (id) {
    case 'requirement':
      return (
        <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e7ecf7" />
              <stop offset="100%" stopColor="#c3cfe6" />
            </linearGradient>
          </defs>
          <circle cx="20" cy="20" r="19" fill={`url(#${gid})`} />
          <circle cx="20" cy="15.5" r="6" fill="#e7b899" />
          <path d="M8 33c1-6.5 6-10.5 12-10.5S31 26.5 32 33Z" fill="#1c2b52" />
          <path d="M15.5 24.5 20 27l4.5-2.5" fill="none" stroke="#dbe1ee" strokeWidth="1.4" />
        </svg>
      );

    case 'matching':
      return (
        <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#7dd3fc" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
          </defs>
          <rect x="8" y="6" width="24" height="30" rx="4" fill={`url(#${gid})`} />
          <rect x="12.5" y="12" width="15" height="2.6" rx="1.3" fill="#fff" opacity="0.9" />
          <rect x="12.5" y="17.5" width="15" height="2.6" rx="1.3" fill="#fff" opacity="0.7" />
          <rect x="12.5" y="23" width="10" height="2.6" rx="1.3" fill="#fff" opacity="0.7" />
          <path d="m29 26 1.6 3.4L34 31l-3.4 1.6L29 36l-1.6-3.4L24 31l3.4-1.6Z" fill="#fde047" />
        </svg>
      );

    case 'screening':
      return (
        <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fde8c8" />
              <stop offset="100%" stopColor="#f6c98a" />
            </linearGradient>
          </defs>
          <rect x="9" y="5" width="22" height="30" rx="3" fill={`url(#${gid})`} />
          <rect x="15" y="3" width="10" height="5" rx="2" fill="#8b6b3f" />
          <rect x="13" y="12" width="10" height="2.4" rx="1.2" fill="#fff" opacity="0.85" />
          <rect x="13" y="17" width="6" height="2.4" rx="1.2" fill="#fff" opacity="0.65" />
          <circle cx="26" cy="26" r="8.5" fill="#3f7fe0" stroke="#fff" strokeWidth="1.6" />
          <path d="M26 21.5V26l3 2" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'shortlisting':
      return (
        <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#a78bfa" />
              <stop offset="100%" stopColor="#3f7fe0" />
            </linearGradient>
          </defs>
          <circle cx="20" cy="20" r="19" fill="#eef2fa" />
          <circle cx="15" cy="17" r="6.4" fill="#fbbf7a" />
          <path d="M6 32c1-5.6 4.6-9 9-9s8 3.4 9 9Z" fill={`url(#${gid})`} />
          <circle cx="26" cy="15" r="5.6" fill="#f2b8a0" />
          <path d="M18.5 30c1-5 4.3-8 7.5-8s6.5 3 7.5 8Z" fill="#3f7fe0" />
        </svg>
      );

    case 'offer':
      return (
        <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#60a5fa" />
              <stop offset="100%" stopColor="#2563eb" />
            </linearGradient>
          </defs>
          <path
            d="M9 10a3 3 0 0 1 3-3h9l7 7v18a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3Z"
            fill={`url(#${gid})`}
          />
          <path d="M21 7v6a1 1 0 0 0 1 1h6" fill="none" stroke="#dbeafe" strokeWidth="1.4" />
          <path
            d="m14.5 23 2.8 2.8L23 19"
            fill="none"
            stroke="#fff"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="14" y="29" width="12" height="2.2" rx="1.1" fill="#dbeafe" />
        </svg>
      );

    case 'deployment':
      return (
        <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#5eead4" />
              <stop offset="100%" stopColor="#2563eb" />
            </linearGradient>
          </defs>
          <circle cx="18" cy="18" r="14" fill={`url(#${gid})`} />
          <path
            d="M18 4c3.2 3.6 4.8 8.6 4.8 14S21.2 28.4 18 32c-3.2-3.6-4.8-8.6-4.8-14S14.8 7.6 18 4Z"
            fill="none"
            stroke="rgba(255,255,255,0.6)"
            strokeWidth="1"
          />
          <path d="M4 18h28" stroke="rgba(255,255,255,0.6)" strokeWidth="1" />
          <path
            d="m26 26 8 8m-2.5-8H36v4.5"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'tracking':
      return (
        <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
          </defs>
          <path d="M4 12a3 3 0 0 1 3-3h8l3 3h15a3 3 0 0 1 3 3v15a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3Z" fill={`url(#${gid})`} />
          <circle cx="28" cy="27" r="8" fill="#1c2b52" />
          <rect x="25.4" y="21" width="5.2" height="4.2" rx="1.2" fill="none" stroke="#fff" strokeWidth="1.3" />
          <path d="M26.2 21v-1.6a1.8 1.8 0 0 1 3.6 0V21" fill="none" stroke="#fff" strokeWidth="1.3" />
          <circle cx="28" cy="27.6" r="1.4" fill="#fff" />
        </svg>
      );

    default:
      return null;
  }
}
