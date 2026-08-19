import styles from './Logo.module.css';

/**
 * Brand lockup: two-tone wordmark over a tagline.
 *
 * "jobz" runs white and "shala" sits on an amber badge. The split is a
 * styling concern, so it lives here rather than as markup in the content
 * files — `brand` stays a single translatable string. Scripts that aren't the
 * Latin wordmark (Devanagari, Arabic) render whole, since the split would
 * land mid-syllable.
 */
export default function Logo({ label, tagline, showTagline = true }) {
  const isLatinWordmark = /^jobz/i.test(label);

  return (
    <span className={styles.logo}>
      <span className={styles.text}>
        <span className={styles.word}>
          {isLatinWordmark ? (
            <>
              {label.slice(0, 4)}
              <span className={styles.badge}>{label.slice(4)}</span>
            </>
          ) : (
            <span className={styles.badge}>{label}</span>
          )}
        </span>
        {showTagline && tagline ? <span className={styles.tagline}>{tagline}</span> : null}
      </span>
    </span>
  );
}
