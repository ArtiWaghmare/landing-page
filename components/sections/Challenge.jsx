import Image from 'next/image';
import Button from '@/components/ui/Button';
import styles from './Challenge.module.css';

export default function Challenge({ content }) {
  const { titleLead, titleItalic, titleAccent, panelTitle, panelSubtitle, employers, candidates, mission } =
    content;

  return (
    <section className="section" id="challenge" aria-labelledby="challenge-title">
      <div className="container">
        <h2 className={styles.title} id="challenge-title">
          {titleLead} <em className={styles.italic}>{titleItalic}</em> <span className={styles.accent}>{titleAccent}</span>
        </h2>

        <div className={styles.panel}>
          <h3 className={styles.panelTitle}>{panelTitle}</h3>
          <p className={styles.panelSubtitle}>{panelSubtitle}</p>

          <div className={styles.bridge}>
            {/* Decorative connector: a suspension-bridge silhouette linking
                the two "sides of the gap" to the mission that closes it. */}
            <svg className={styles.bridgeArt} viewBox="0 0 900 140" aria-hidden="true" focusable="false">
              <path
                d="M40 120c60-70 200-70 260 0M600 120c60-70 200-70 260 0"
                fill="none"
                stroke="var(--c-border-strong)"
                strokeWidth="2"
              />
              <path d="M40 60v60M300 60v60M600 60v60M860 60v60" stroke="var(--c-border-strong)" strokeWidth="2" />
              <line x1="20" y1="122" x2="880" y2="122" stroke="var(--c-border-strong)" strokeWidth="3" />
              {[80, 140, 200, 260, 640, 700, 760, 820].map((x) => (
                <line key={x} x1={x} y1="122" x2={x} y2="136" stroke="var(--c-border-strong)" strokeWidth="3" />
              ))}
            </svg>

            <div className={styles.side}>
              <Image
                src="/images/challenge-employer.png"
                width={43}
                height={60}
                alt=""
                className={styles.sideIcon}
              />
              <h4 className={styles.sideTitle}>{employers.title}</h4>
              <ul className={styles.sideList}>
                {employers.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className={styles.mission}>
              <Image
                src="/images/challenge-mission.png"
                width={60}
                height={60}
                alt=""
                className={styles.missionIcon}
              />
              <h4 className={styles.missionTitle}>{mission.title}</h4>
              <p className={styles.missionText}>{mission.description}</p>
              <Button href="#about" variant="primary" size="sm">
                {mission.cta}
              </Button>
            </div>

            <div className={styles.side}>
              <Image
                src="/images/challenge-candidate.png"
                width={44}
                height={60}
                alt=""
                className={styles.sideIcon}
              />
              <h4 className={styles.sideTitle}>{candidates.title}</h4>
              <ul className={styles.sideList}>
                {candidates.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
