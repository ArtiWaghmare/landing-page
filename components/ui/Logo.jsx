import styles from './Logo.module.css';

/**
 * Brand lockup: mark + two-tone wordmark + tagline.
 *
 * The wordmark splits "jobz" / "shala" so the amber half stays a styling
 * decision here rather than markup baked into the content files. `brand` is
 * still translatable — when it is not the Latin wordmark we render it whole.
 */
export default function Logo({ label, tagline, showTagline = true }) {
  const isLatinWordmark = label.toLowerCase().startsWith('jobz');

  return (
    <span className={styles.logo}>
      <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true" focusable="false">
        <rect width="32" height="32" rx="9" fill="var(--c-primary)" />
        <path
          d="M11.5 9h9v9a5 5 0 0 1-5 5 5 5 0 0 1-4.9-4"
          fill="none"
          stroke="var(--c-on-primary)"
          strokeWidth="2.7"
          strokeLinecap="round"
        />
      </svg>

      <span className={styles.text}>
        <span className={styles.word}>
          {isLatinWordmark ? (
            <>
              {label.slice(0, 4)}
              <span className={styles.accent}>{label.slice(4)}</span>
            </>
          ) : (
            label
          )}
        </span>
        {showTagline && tagline ? <span className={styles.tagline}>{tagline}</span> : null}
      </span>
    </span>
  );
}
