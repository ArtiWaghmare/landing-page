import Icon from '@/components/ui/Icon';
import styles from './CategoryCard.module.css';

export default function CategoryCard({ category, openingsSuffix }) {
  return (
    <a href="#jobs" className={styles.card}>
      <span className={styles.icon}>
        <Icon name={category.icon} size={22} />
      </span>
      <h3 className={styles.name}>{category.name}</h3>
      <p className={styles.count}>
        {category.count} {openingsSuffix}
      </p>
      <span className={styles.arrow} aria-hidden="true">
        <Icon name="arrowRight" size={18} />
      </span>
    </a>
  );
}
