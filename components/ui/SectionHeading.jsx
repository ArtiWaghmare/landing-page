import styles from './SectionHeading.module.css';

/**
 * Shared eyebrow + title + subtitle block used by every content section, so
 * vertical rhythm and type scale stay identical down the page.
 */
export default function SectionHeading({ eyebrow, title, subtitle, align = 'center', id }) {
  return (
    <header className={`${styles.head} ${styles[align]}`}>
      {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
      <h2 className={styles.title} id={id}>
        {title}
      </h2>
      {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
    </header>
  );
}
