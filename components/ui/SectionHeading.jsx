import styles from './SectionHeading.module.css';

/**
 * Shared eyebrow + title + subtitle block used by every content section, so
 * vertical rhythm and type scale stay identical down the page.
 *
 * Titles in this design are two-tone: a white lead followed by a cyan term.
 * Pass `titleAccent` to get that treatment without callers needing the class.
 */
export default function SectionHeading({
  eyebrow,
  title,
  titleAccent,
  subtitle,
  align = 'center',
  id,
}) {
  return (
    <header className={`${styles.head} ${styles[align]}`}>
      {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
      <h2 className={styles.title} id={id}>
        {title}
        {titleAccent ? <span className={styles.accent}> {titleAccent}</span> : null}
      </h2>
      {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
    </header>
  );
}
