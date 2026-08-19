import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import CategoryCard from '@/components/cards/CategoryCard';
import styles from './Categories.module.css';

export default function Categories({ content }) {
  return (
    <section className="section section--surface" id="categories" aria-labelledby="categories-title">
      <div className="container">
        <SectionHeading id="categories-title" title={content.title} subtitle={content.subtitle} />

        <ul className={styles.grid}>
          {content.items.map((item) => (
            <li key={item.id}>
              <CategoryCard category={item} openingsSuffix={content.openingsSuffix} />
            </li>
          ))}
        </ul>

        <div className={styles.footer}>
          <Button href="#jobs" variant="secondary" size="md">
            {content.viewAll}
            <Icon name="arrowRight" size={18} />
          </Button>
        </div>
      </div>
    </section>
  );
}
