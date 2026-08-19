/**
 * Inline SVG icon set.
 *
 * Deliberately not an icon library: these ship as part of the markup, so there
 * is no extra network request, no font file, and no unused glyphs in the
 * bundle. Every path is drawn on a 24x24 grid with `currentColor` so icons
 * inherit text colour.
 */

const paths = {
  code: <path d="M9 18 3 12l6-6m6 0 6 6-6 6" />,
  pen: <path d="M4 20h4L20 8a2.8 2.8 0 0 0-4-4L4 16v4Zm10-14 4 4" />,
  megaphone: <path d="M3 11v2a2 2 0 0 0 2 2h2l9 5V4L7 9H5a2 2 0 0 0-2 2Zm16-2a4 4 0 0 1 0 6" />,
  chart: <path d="M4 20V10m5 10V4m5 16v-7m5 7V8" />,
  wallet: (
    <>
      <path d="M3 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8Z" />
      <path d="M19 10h2v4h-2a2 2 0 0 1 0-4Z" />
    </>
  ),
  users: (
    <>
      <path d="M15 20v-1.5a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4V20" />
      <circle cx="8.5" cy="7" r="3.2" />
      <path d="M17 10.5a3 3 0 1 0-1.5-5.6M22 20v-1.5a4 4 0 0 0-3-3.8" />
    </>
  ),
  headset: <path d="M4 14v-2a8 8 0 0 1 16 0v2m-16 0a2 2 0 0 1 2-2h1v6H6a2 2 0 0 1-2-2v-2Zm16 0a2 2 0 0 0-2-2h-1v6h1a2 2 0 0 0 2-2v-2Zm-2 4v1a3 3 0 0 1-3 3h-3" />,
  heart: <path d="M12 20s-7-4.4-7-9.3A4.2 4.2 0 0 1 12 8a4.2 4.2 0 0 1 7 2.7C19 15.6 12 20 12 20Z" />,
  user: (
    <>
      <circle cx="12" cy="8" r="3.6" />
      <path d="M5 20v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="12" cy="12" r="0.6" fill="currentColor" />
    </>
  ),
  send: <path d="M21 3 10.5 13.5M21 3l-6.8 18-3.7-7.5L3 9.8 21 3Z" />,
  shield: <path d="M12 21s7-3.2 7-9V6.2L12 3.5 5 6.2V12c0 5.8 7 9 7 9Z m-2.6-9.4 2 2 3.6-3.8" />,
  bell: <path d="M18 15v-4a6 6 0 0 0-12 0v4l-1.6 2.4A.6.6 0 0 0 5 18.4h14a.6.6 0 0 0 .5-1L18 15Zm-4 3.4a2 2 0 0 1-4 0" />,
  sparkle: <path d="m12 3 2.1 5.4L19.5 10.5l-5.4 2.1L12 18l-2.1-5.4L4.5 10.5l5.4-2.1L12 3Zm7 8.5.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9.9-2.3Z" />,
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-3.6-3.6" />
    </>
  ),
  location: (
    <>
      <path d="M12 21s7-5.3 7-10.4A7 7 0 0 0 5 10.6C5 15.7 12 21 12 21Z" />
      <circle cx="12" cy="10.4" r="2.6" />
    </>
  ),
  briefcase: (
    <>
      <path d="M3 8.5h18v10a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5v-10Z" />
      <path d="M9 8.5V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v2.5M3 13h18" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 1.8" />
    </>
  ),
  bookmark: <path d="M6.5 3.5h11a1 1 0 0 1 1 1v16l-6.5-4.2L5.5 20.5v-16a1 1 0 0 1 1-1Z" />,
  arrowRight: <path d="M4 12h15m-6-6 6 6-6 6" />,
  check: <path d="m5 12.8 4.6 4.4L19 6.8" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.2 2.4 3.3 5.3 3.3 8.5S14.2 18.1 12 20.5c-2.2-2.4-3.3-5.3-3.3-8.5S9.8 5.9 12 3.5Z" />
    </>
  ),
  chevronDown: <path d="m6 9.5 6 6 6-6" />,
  star: (
    <path
      d="m12 3.8 2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8 2.5-5Z"
      fill="currentColor"
      stroke="none"
    />
  ),
  quote: (
    <path
      d="M9.6 6.5C6.5 8 5 10.4 5 13.6V18h5.6v-5.6H8.2c.1-1.8.9-3.1 2.5-4l-1.1-1.9Zm8.6 0C15.1 8 13.6 10.4 13.6 13.6V18h5.6v-5.6h-2.4c.1-1.8.9-3.1 2.5-4l-1.1-1.9Z"
      fill="currentColor"
      stroke="none"
    />
  ),
  mail: (
    <>
      <path d="M3 7a1.5 1.5 0 0 1 1.5-1.5h15A1.5 1.5 0 0 1 21 7v10a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17V7Z" />
      <path d="m3.6 6.8 8.4 6 8.4-6" />
    </>
  ),
  linkedin: (
    <path
      d="M4.8 3.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM3.2 9.3h3.2v11.2H3.2V9.3Zm5.6 0H12v1.5c.6-1 1.8-1.8 3.5-1.8 2.8 0 4.3 1.8 4.3 5v6.5h-3.2v-6c0-1.6-.6-2.6-2-2.6-1.2 0-1.9.8-2.2 1.6-.1.3-.1.7-.1 1.1v5.9H8.8V9.3Z"
      fill="currentColor"
      stroke="none"
    />
  ),
  twitter: (
    <path
      d="M17.2 3.5h3.3l-7.2 8.2 8.4 11.1h-6.6l-5.2-6.8-5.9 6.8H0.7l7.7-8.8L0.4 3.5h6.8l4.7 6.2 5.3-6.2Zm-1.2 17.4h1.8L6.6 5.3H4.7l11.3 15.6Z"
      fill="currentColor"
      stroke="none"
    />
  ),
  instagram: (
    <>
      <rect x="3.4" y="3.4" width="17.2" height="17.2" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="16.8" cy="7.2" r="1.1" fill="currentColor" stroke="none" />
    </>
  ),
  youtube: (
    <>
      <rect x="2.6" y="5.4" width="18.8" height="13.2" rx="4" />
      <path d="m10.4 9.6 5 2.4-5 2.4V9.6Z" fill="currentColor" stroke="none" />
    </>
  ),
};

export default function Icon({ name, size = 20, className, ...rest }) {
  const glyph = paths[name];
  if (!glyph) return null;

  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {glyph}
    </svg>
  );
}
