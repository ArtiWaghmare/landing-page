import SectionHeading from '@/components/ui/SectionHeading';
import FeatureCard from '@/components/cards/FeatureCard';
import styles from './Challenge.module.css';

export default function Challenge({ content }) {
  return (
    <section className="section" id="challenge" aria-labelledby="challenge-title">
      <div className="container">
        <SectionHeading
          id="challenge-title"
          title={content.titleLead}
          titleAccent={content.titleAccent}
          subtitle={content.subtitle}
        />

        <ul className={styles.grid}>
          {content.items.map((item) => (
            <li key={item.id}>
              <FeatureCard feature={item} tone="warn" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
