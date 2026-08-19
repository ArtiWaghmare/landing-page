import SectionHeading from '@/components/ui/SectionHeading';
import StepCard from '@/components/cards/StepCard';
import styles from './HowItWorks.module.css';

export default function HowItWorks({ content }) {
  return (
    <section className="section section--surface" id="how-it-works" aria-labelledby="how-title">
      <div className="container">
        <SectionHeading
          id="how-title"
          eyebrow={content.eyebrow}
          title={content.title}
          subtitle={content.subtitle}
        />

        <div className={styles.grid}>
          {/* Rail connecting the three steps; hidden once they stack. */}
          <span className={styles.rail} aria-hidden="true" />
          {content.steps.map((step) => (
            <StepCard key={step.id} step={step} />
          ))}
        </div>
      </div>
    </section>
  );
}
