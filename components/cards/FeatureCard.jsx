import Icon from '@/components/ui/Icon';
import styles from './FeatureCard.module.css';

export default function FeatureCard({ feature }) {
  return (
    <article className={styles.card}>
      <span className={styles.icon}>
        <Icon name={feature.icon} size={22} />
      </span>
      <h3 className={styles.title}>{feature.title}</h3>
      <p className={styles.description}>{feature.description}</p>
    </article>
  );
}
