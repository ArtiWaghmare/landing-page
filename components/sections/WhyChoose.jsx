import Image from 'next/image';
import Icon from '@/components/ui/Icon';
import Button from '@/components/ui/Button';
import styles from './WhyChoose.module.css';

/**
 * Endorsement photo referenced by path rather than imported: the file has
 * not been supplied yet (unlike the hero and logo, which were recovered from
 * disk). next/image degrades gracefully when the source is missing — the
 * page still renders, only that one image request 404s — so nothing breaks
 * in its absence. Drop the export at this path in /public and it appears
 * with no code change.
 */
const TEAM_IMAGE = '/why-choose-team.png';

export default function WhyChoose({ content }) {
  const { titleLead, titleItalic, titleAccent, panelTitle, capabilities, quote, cta } = content;

  return (
    <section className="section" id="why-choose" aria-labelledby="why-choose-title">
      <div className="container">
        <h2 className={styles.title} id="why-choose-title">
          {titleLead} <em className={styles.italic}>{titleItalic}</em>{' '}
          <span className={styles.accent}>{titleAccent}</span>
        </h2>

        <div className={styles.panel}>
          <div className={styles.copy}>
            <h3 className={styles.panelTitle}>{panelTitle}</h3>

            <ul className={styles.pills}>
              {capabilities.map((item) => (
                <li key={item} className={styles.pill}>
                  {item}
                </li>
              ))}
            </ul>

            <p className={styles.quote}>
              <Icon name="quote" size={20} className={styles.quoteMark} />
              {quote}
            </p>

            <Button href="#solutions" variant="primary" size="sm">
              {cta}
            </Button>
          </div>

          {/* Decorative — the panel copy carries the meaning — so the
              artwork is aria-hidden with an empty alt. */}
          <div className={styles.photo} aria-hidden="true">
            <Image src={TEAM_IMAGE} alt="" fill sizes="(max-width: 900px) 0px, 42vw" className={styles.photoImg} />
          </div>
        </div>
      </div>
    </section>
  );
}
