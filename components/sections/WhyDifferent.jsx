import Icon from '@/components/ui/Icon';
import Image from 'next/image';
import styles from './WhyDifferent.module.css';

/** Real asset — recovered from the pasted reference. */
const TEAM_IMAGE = '/images/team-reviewing-documents.webp';

export default function WhyDifferent({ content }) {
  const { titleLead, titleAccent, panelTitle, vsLabel, traditional, jobzshala } = content;

  return (
    <section className="section section--surface" id="why-different" aria-labelledby="why-different-title">
      <div className="container">
        <h2 className={styles.title} id="why-different-title">
          {titleLead} <span className={styles.accent}>{titleAccent}</span>
        </h2>

        <div className={styles.panel}>
          <div className={styles.copy}>
            <h3 className={styles.panelTitle}>{panelTitle}</h3>

            <div className={styles.compare}>
              <div className={styles.column}>
                <h4 className={styles.columnTitle}>{traditional.title}</h4>
                <ul className={styles.list}>
                  {traditional.items.map((item) => (
                    <li key={item} className={styles.negative}>
                      <Icon name="close" size={13} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <span className={styles.vs} aria-hidden="true">
                {vsLabel}
              </span>

              <div className={styles.column}>
                <h4 className={`${styles.columnTitle} ${styles.columnTitleAccent}`}>{jobzshala.title}</h4>
                <ul className={styles.list}>
                  {jobzshala.items.map((item) => (
                    <li key={item} className={styles.positive}>
                      <Icon name="check" size={13} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Decorative — the comparison table carries the meaning — so the
              photo is aria-hidden with an empty alt. */}
          <div className={styles.photo} aria-hidden="true">
            <Image src={TEAM_IMAGE} alt="" fill sizes="(max-width: 900px) 0px, 40vw" className={styles.photoImg} />
          </div>
        </div>
      </div>
    </section>
  );
}
