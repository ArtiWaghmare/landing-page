import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import styles from './CtaBanner.module.css';

export default function CtaBanner({ content }) {
  return (
    <section className={styles.section} id="signup" aria-labelledby="cta-title">
      <div className="container">
        <div className={styles.panel}>
          <div className={styles.mesh} aria-hidden="true" />

          <h2 className={styles.title} id="cta-title">
            {content.titleLead} <span className={styles.accent}>{content.titleAccent}</span>
          </h2>
          <p className={styles.subtitle}>{content.subtitle}</p>

          <div className={styles.actions}>
            <Button href="#request" variant="primary" size="lg">
              {content.primary}
              <Icon name="arrowRight" size={18} />
            </Button>
            <Button href="#profile" variant="secondary" size="lg">
              {content.secondary}
              <Icon name="arrowRight" size={18} />
            </Button>
          </div>

          <p className={styles.note}>{content.note}</p>
        </div>
      </div>
    </section>
  );
}
