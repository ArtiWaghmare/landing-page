import Image from 'next/image';
import styles from './Logo.module.css';

/**
 * Brand lockup: the supplied wordmark over its tagline.
 *
 * The artwork is the real asset, alpha-keyed off its white backdrop, sized to
 * the prototype's 183x37 nav slot. A logo doesn't translate, so the image is
 * fixed and only the alt text and tagline follow the active locale.
 */
export default function Logo({ label, tagline, showTagline = true }) {
  return (
    <span className={styles.logo}>
      <Image
        src="/logo.png"
        alt={label}
        width={185}
        height={37}
        priority
        className={styles.mark}
      />
      {showTagline && tagline ? <span className={styles.tagline}>{tagline}</span> : null}
    </span>
  );
}
