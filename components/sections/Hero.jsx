import Icon from '@/components/ui/Icon';
import Button from '@/components/ui/Button';
import styles from './Hero.module.css';

export default function Hero({ content }) {
  const { badge, titleLead, titleItalic, titleAccent, subtitle, ctaPrimary, ctaSecondary, chips } = content;

  return (
    <section className={styles.hero} id="top">
      {/* Storm backdrop, built from gradients so it costs nothing on the
          critical path. Dropping hero-workforce.png into /public layers the
          real photography on top; if the file is absent nothing breaks. */}
      <div className={styles.sky} aria-hidden="true" />
      <div className={styles.bolts} aria-hidden="true" />
      <div className={styles.skyline} aria-hidden="true" />
      <div className={styles.photo} aria-hidden="true" />
      <div className={styles.veil} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={styles.badge}>
            <Icon name="sparkle" size={13} />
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

      <div className={`container ${styles.chipsWrap}`}>
        <ul className={styles.chips}>
          {chips.map((chip) => (
            <li key={chip.id} className={styles.chip}>
              <Icon name="sparkle" size={13} />
              {chip.label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
