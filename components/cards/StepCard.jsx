import Icon from '@/components/ui/Icon';
import styles from './StepCard.module.css';

export default function StepCard({ step }) {
  return (
    <article className={styles.step}>
      <span className={styles.icon}>
        <Icon name={step.icon} size={26} />
      </span>
      <span className={styles.number} aria-hidden="true">
        {step.number}
      </span>
      <h3 className={styles.title}>{step.title}</h3>
      <p className={styles.description}>{step.description}</p>
    </article>
  );
}
