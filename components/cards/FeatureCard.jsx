import Icon from '@/components/ui/Icon';
import styles from './FeatureCard.module.css';

/**
 * `tone` switches the icon treatment: cyan for capabilities, amber for the
 * problem statements in the challenge section.
 */
export default function FeatureCard({ feature, tone = 'accent' }) {
  return (
    <article className={styles.card}>
      <span className={`${styles.icon} ${styles[tone]}`}>
        <Icon name={feature.icon} size={20} />
      </span>
      <h3 className={styles.title}>{feature.title}</h3>
      <p className={styles.description}>{feature.description}</p>
    </article>
  );
}
