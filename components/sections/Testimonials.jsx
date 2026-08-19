import SectionHeading from '@/components/ui/SectionHeading';
import TestimonialCard from '@/components/cards/TestimonialCard';
import styles from './Testimonials.module.css';

export default function Testimonials({ content }) {
  return (
    <section className="section section--surface" id="testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <SectionHeading
          id="testimonials-title"
          eyebrow={content.eyebrow}
          title={content.titleLead}
          titleAccent={content.titleAccent}
          subtitle={content.subtitle}
        />

        <ul className={styles.grid}>
          {content.items.map((testimonial) => (
            <li key={testimonial.id}>
              <TestimonialCard testimonial={testimonial} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
