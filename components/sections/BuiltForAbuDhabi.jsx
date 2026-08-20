import Image from 'next/image';
import styles from './BuiltForAbuDhabi.module.css';

/** Real asset — the city skyline silhouette used in the reference design. */
const SKYLINE_IMAGE = '/images/skyline-silhouette.png';

export default function BuiltForAbuDhabi({ content }) {
  const { titleLead, titleItalic, titleAccent, leadIn, bold, leadOut } = content;

  return (
    <section className={styles.section} id="built-for" aria-labelledby="built-for-title">
      {/* Text content — constrained to container width */}
      <div className={`container ${styles.inner}`}>
        <h2 className={styles.title} id="built-for-title">
          {titleLead} <em className={styles.italic}>{titleItalic}</em>{' '}
          <span className={styles.accent}>{titleAccent}</span>
        </h2>

        <p className={styles.text}>
          {leadIn} <strong>{bold}</strong> {leadOut}
        </p>
      </div>

      {/* Skyline sits outside .container so it spans the full section width
          edge-to-edge, exactly as in the reference. Decorative aria-hidden. */}
      <div className={styles.skyline} aria-hidden="true">
        <Image
          src={SKYLINE_IMAGE}
          alt=""
          fill
          sizes="100vw"
          className={styles.skylineImg}
        />
      </div>
    </section>
  );
}
