import Image from 'next/image';
import styles from './BuiltForAbuDhabi.module.css';

/** Real asset — recovered from the pasted skyline reference. */
const SKYLINE_IMAGE = '/images/skyline-silhouette.png';

export default function BuiltForAbuDhabi({ content }) {
  const { titleLead, titleItalic, titleAccent, leadIn, bold, leadOut } = content;

  return (
    <section className={styles.section} id="built-for" aria-labelledby="built-for-title">
      <div className={`container ${styles.inner}`}>
        <h2 className={styles.title} id="built-for-title">
          {titleLead} <em className={styles.italic}>{titleItalic}</em>{' '}
          <span className={styles.accent}>{titleAccent}</span>
        </h2>

        <p className={styles.text}>
          {leadIn} <strong>{bold}</strong> {leadOut}
        </p>
      </div>

      {/* Sits in normal flow below the text, not as a faded background wash
          behind it — decorative, so aria-hidden with an empty alt. Below
          the fold, so no `priority`: that would force an eager preload for
          an image nobody sees on first paint. */}
      <div className={styles.skyline} aria-hidden="true">
        <Image src={SKYLINE_IMAGE} alt="" fill sizes="100vw" className={styles.skylineImg} />
      </div>
    </section>
  );
}
