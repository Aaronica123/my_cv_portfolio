import SectionHead from './SectionHead';
import { experienceItems } from '@/data/content';
import styles from '@/styles/Experience.module.css';

export default function Experience() {
  return (
    <section id="experience">
      <SectionHead
        kicker="04 / The journey"
        title={<>Learning by<br />doing.</>}
        description="Real-world experience, continuous learning and a solid foundation in information technology."
      />
      <div className={styles.grid}>
        {experienceItems.map((item, i) => (
          <article key={i} className={styles.card}>
            <div className={styles.date}>{item.date}</div>
            <h3>{item.title}</h3>
            <div className={styles.place}>{item.place}</div>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}