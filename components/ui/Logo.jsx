import styles from './Logo.module.css';

/**
 * Brand lockup, rebuilt as vector so it stays crisp at any density and costs
 * no extra request.
 *
 * The mark reads "j" + a location pin (standing in for the "o", with a
 * necktie inside it) + "bz" in brand blue, then "shala" reversed out of a
 * yellow slab with a rounded top-right corner.
 *
 * That split is a styling concern, so it lives here rather than as markup in
 * the content files — `brand` stays one translatable string. Scripts that are
 * not the Latin wordmark render whole on the slab, since slicing would land
 * mid-syllable.
 */
function PinGlyph() {
  return (
    <svg className={styles.pin} viewBox="0 0 100 132" aria-hidden="true" focusable="false">
      {/* Pin body */}
      <path d="M50 130S6 80 6 48a44 44 0 1 1 88 0c0 32-44 82-44 82Z" fill="currentColor" />
      {/* Recessed disc */}
      <circle cx="50" cy="48" r="27" fill="var(--c-brand-yellow)" />
      {/* Necktie */}
      <path d="M43 25h14l-3 15h-8Z" fill="#fff" />
      <path d="M46 41h8l4 35-8 12-8-12Z" fill="#fff" />
    </svg>
  );
}

export default function Logo({ label, tagline, showTagline = true }) {
  const isLatinWordmark = /^jobz/i.test(label);

  return (
    <span className={styles.logo}>
      <span className={styles.lockup}>
        {isLatinWordmark ? (
          <>
            <span className={styles.blue}>
              {label.slice(0, 1)}
              <PinGlyph />
              {label.slice(2, 4)}
            </span>
            <span className={styles.slab}>{label.slice(4)}</span>
          </>
        ) : (
          <span className={styles.slab}>{label}</span>
        )}
      </span>

      {showTagline && tagline ? <span className={styles.tagline}>{tagline}</span> : null}
    </span>
  );
}
