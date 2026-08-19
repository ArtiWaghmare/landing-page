import Image from 'next/image';
import Button from '@/components/ui/Button';
import styles from './Vision.module.css';

export default function Vision({ content }) {
  const { title, paragraphs, hireCard, candidateCard } = content;

  return (
    <section className="section" id="vision" aria-labelledby="vision-title">
      <div className="container">
        <h2 className={styles.title} id="vision-title">
          {title}
        </h2>

        <div className={styles.visionWrap}>
          <div className={styles.panel}>
            {paragraphs.map((p, i) => (
              <p key={p} className={i === 0 ? styles.lead : undefined}>
                {p}
              </p>
            ))}
          </div>

          {/* Overlaps the panel's top-right corner rather than sitting
              beside it — decorative, so aria-hidden with an empty alt. */}
          <div className={styles.photo} aria-hidden="true">
            <Image
              src="/images/professional-woman-pointing.jpg"
              alt=""
              fill
              sizes="(max-width: 780px) 0px, 420px"
              className={styles.photoImg}
            />
          </div>
        </div>

        <div className={styles.cards}>
          <article className={`${styles.card} ${styles.cardHire}`}>
            <div className={styles.cardCopy}>
              <h3 className={styles.cardTitle}>{hireCard.title}</h3>
              <p className={styles.cardText}>{hireCard.text}</p>
              <Button href="#request" variant="primary" size="sm">
                {hireCard.cta}
              </Button>
            </div>
            <div className={styles.cardPhoto} aria-hidden="true">
              <Image src="/images/professional-man-tablet.png" alt="" fill sizes="180px" className={styles.cardPhotoImg} />
            </div>
          </article>

          <article className={`${styles.card} ${styles.cardCandidate}`}>
            <div className={styles.cardCopy}>
              <h3 className={styles.cardTitle}>{candidateCard.title}</h3>
              <p className={styles.cardText}>{candidateCard.text}</p>
              <Button href="#profile" variant="dark" size="sm">
                {candidateCard.cta}
              </Button>
            </div>
            <div className={styles.cardPhoto} aria-hidden="true">
              <Image src="/images/worker-mobile-checkin.webp" alt="" fill sizes="180px" className={styles.cardPhotoImg} />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
