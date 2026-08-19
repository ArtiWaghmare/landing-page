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
            {content.title}
          </h2>
          <p className={styles.subtitle}>{content.subtitle}</p>

          <div className={styles.actions}>
            <Button href="#signup" variant="inverse" size="lg">
              {content.primary}
              <Icon name="arrowRight" size={18} />
            </Button>
            <Button href="#employers" variant="inverseOutline" size="lg">
              {content.secondary}
            </Button>
          </div>

          <p className={styles.note}>{content.note}</p>
        </div>
      </div>
    </section>
  );
}
