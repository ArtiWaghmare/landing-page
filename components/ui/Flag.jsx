const FLAG_IDS = {
  ae: 'flag-ae',
  sa: 'flag-sa',
  qa: 'flag-qa',
  om: 'flag-om',
  kw: 'flag-kw',
  bh: 'flag-bh',
};

/**
 * Circular GCC flag badges, drawn as inline SVG rather than emoji.
 *
 * Emoji flags render inconsistently across platforms (Windows shows the
 * two-letter country code instead of the flag on many builds), so this is a
 * hand-drawn 40x40 vector per country, clipped to a circle. Simplified where
 * a real flag has fine detail — Qatar and Bahrain's serrations are reduced to
 * five teeth, Saudi Arabia's shahada script is dropped in favour of a
 * recognisable sword silhouette — since these render at ~18px.
 *
 * A flag doesn't translate, so this is keyed off `code` (the country id
 * already in the content files) rather than living in the dictionaries.
 */
function FlagGlyph({ code }) {
  switch (code) {
    case 'ae':
      return (
        <>
          <rect width="40" height="40" fill="#00732f" />
          <rect y="13.33" width="40" height="13.34" fill="#fff" />
          <rect y="26.67" width="40" height="13.33" fill="#000" />
          <rect width="12" height="40" fill="#ff0000" />
        </>
      );
    case 'sa':
      return (
        <>
          <rect width="40" height="40" fill="#0b5c34" />
          <path
            d="M10 24c4-3 16-3 20 0"
            fill="none"
            stroke="#fff"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path d="M12 27h16l-3 3H15z" fill="#fff" />
        </>
      );
    case 'qa':
      return (
        <>
          <rect width="40" height="40" fill="#8a1538" />
          <polygon
            points="0,0 15,0 10,4 15,8 10,12 15,16 10,20 15,24 10,28 15,32 10,36 15,40 0,40"
            fill="#fff"
          />
        </>
      );
    case 'om':
      return (
        <>
          <rect y="0" width="40" height="13.33" fill="#fff" />
          <rect y="13.33" width="40" height="13.34" fill="#db161e" />
          <rect y="26.67" width="40" height="13.33" fill="#008550" />
          <rect width="12" height="40" fill="#db161e" />
        </>
      );
    case 'kw':
      return (
        <>
          <rect width="40" height="13.33" fill="#007a3d" />
          <rect y="13.33" width="40" height="13.34" fill="#fff" />
          <rect y="26.67" width="40" height="13.33" fill="#ce1126" />
          <polygon points="0,0 12,0 5,20 12,40 0,40" fill="#000" />
        </>
      );
    case 'bh':
      return (
        <>
          <rect width="40" height="40" fill="#ce1126" />
          <polygon
            points="0,0 15,0 10,4 15,8 10,12 15,16 10,20 15,24 10,28 15,32 10,36 15,40 0,40"
            fill="#fff"
          />
        </>
      );
    default:
      return null;
  }
}

export default function Flag({ code, size = 18, className }) {
  const clipId = FLAG_IDS[code];
  if (!clipId) return null;

  return (
    <svg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <clipPath id={clipId}>
        <circle cx="20" cy="20" r="20" />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        <FlagGlyph code={code} />
      </g>
      <circle cx="20" cy="20" r="19.25" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
    </svg>
  );
}
