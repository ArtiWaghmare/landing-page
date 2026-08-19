import SectionHeading from '@/components/ui/SectionHeading';
import StepCard from '@/components/cards/StepCard';
import styles from './Solutions.module.css';

export default function Solutions({ content }) {
  return (
    <section className="section section--surface" id="solutions" aria-labelledby="solutions-title">
      <div className="container">
        <SectionHeading
          id="solutions-title"
          eyebrow={content.eyebrow}
          title={content.titleLead}
          titleAccent={content.titleAccent}
          subtitle={content.subtitle}
        />

        <ol className={styles.grid}>
          {/* Rail connecting the four stages; hidden once they stack. */}
          <span className={styles.rail} aria-hidden="true" />
          {content.items.map((item) => (
            <li key={item.id}>
              <StepCard step={item} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
