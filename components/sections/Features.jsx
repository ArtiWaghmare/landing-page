import SectionHeading from '@/components/ui/SectionHeading';
import FeatureCard from '@/components/cards/FeatureCard';
import styles from './Features.module.css';

export default function Features({ content }) {
  return (
    <section className="section" id="features" aria-labelledby="features-title">
      <div className="container">
        <SectionHeading
          id="features-title"
          eyebrow={content.eyebrow}
          title={content.titleLead}
          titleAccent={content.titleAccent}
          subtitle={content.subtitle}
        />

        <ul className={styles.grid}>
          {content.items.map((feature) => (
            <li key={feature.id}>
              <FeatureCard feature={feature} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
