import SectionHead from './SectionHead';
import SkillCard from './SkillCard';
import { skills } from '@/data/content';
import styles from '@/styles/Skills.module.css';

export default function Skills() {
  return (
    <section id="stack">
      <SectionHead
        kicker="03 / The toolkit"
        title={<>Tools for the<br />whole play.</>}
        description="From the interface to the infrastructure, I enjoy understanding how the pieces connect."
      />
      <div className={styles.grid}>
        {skills.map((s) => <SkillCard key={s.title} {...s} />)}
      </div>
    </section>
  );
}