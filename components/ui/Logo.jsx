import styles from './Logo.module.css';

/**
 * Brand mark. Drawn as inline SVG rather than an image file so it stays crisp
 * at every density and costs zero extra requests on first paint.
 */
export default function Logo({ label, tone = 'dark' }) {
  return (
    <span className={`${styles.logo} ${tone === 'light' ? styles.light : ''}`}>
      <svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true" focusable="false">
        <rect width="32" height="32" rx="9" fill="var(--c-primary)" />
        <path
          d="M11 9.5h10v9.2a5.4 5.4 0 0 1-5.4 5.4A5.4 5.4 0 0 1 10.2 20"
          fill="none"
          stroke="#fff"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <circle cx="21.6" cy="10.4" r="2.3" fill="var(--c-accent)" />
      </svg>
      <span className={styles.word}>{label}</span>
    </span>
  );
}
