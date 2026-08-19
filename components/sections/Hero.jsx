import Image from 'next/image';
import Icon from '@/components/ui/Icon';
import Button from '@/components/ui/Button';
import styles from './Hero.module.css';

/** Flattened hero scene: skyline, GCC lightning map, water and workforce. */
const HERO_IMAGE = '/hero-workforce.webp';

export default function Hero({ content }) {
  const { badge, titleLead, titleItalic, titleAccent, subtitle, ctaPrimary, ctaSecondary, chips } = content;

  return (
    <section className={styles.hero} id="top">
      {/* The artwork band. Backdrop layers are scoped here so they never
          stretch behind the capability strip below. */}
      <div className={styles.stage}>
        {/* Fallback scene in CSS — shows through until the exported artwork
            is in place, and sits behind it afterwards. */}
        <div className={styles.sky} aria-hidden="true" />
        <div className={styles.bolts} aria-hidden="true" />
        <div className={styles.skyline} aria-hidden="true" />

        {/* The LCP element: eager + high priority, served as AVIF/WebP at the
            size the viewport actually needs. Decorative — the headline
            carries the meaning — so alt is empty. */}
        <div className={styles.photo} aria-hidden="true">
          <Image
            src={HERO_IMAGE}
            alt=""
            fill
            priority
            sizes="(max-width: 900px) 100vw, 70vw"
            quality={82}
            className={styles.photoImg}
          />
        </div>

        <div className={styles.veil} aria-hidden="true" />

        <div className={`container ${styles.inner}`}>
          <div className={styles.copy}>
            <p className={styles.badge}>
              <Icon name="sparkle" size={12} />
              {badge}
            </p>

            <h1 className={styles.title}>
              {titleLead} <em className={styles.italic}>{titleItalic}</em>{' '}
              <span className={styles.accent}>{titleAccent}</span>
            </h1>

            <p className={styles.subtitle}>{subtitle}</p>

            <div className={styles.actions}>
              <Button href="#request" variant="primary" size="md">
                {ctaPrimary}
                <Icon name="arrowRight" size={16} />
              </Button>
              <Button href="#profile" variant="secondary" size="md">
                {ctaSecondary}
                <Icon name="arrowRight" size={16} />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Capability strip on its own darker band. */}
      <div className={styles.chipsBand}>
        <div className="container">
          <ul className={styles.chips}>
            {chips.map((chip) => (
              <li key={chip.id} className={styles.chip}>
                <Icon name="sparkle" size={12} />
                {chip.label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
