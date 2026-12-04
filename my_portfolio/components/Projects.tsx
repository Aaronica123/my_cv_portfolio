import SectionHead from './SectionHead';
import ProjectCard from './ProjectCard';
import { projects } from '@/data/content';
import styles from '@/styles/Projects.module.css';

export default function Projects() {
  return (
    <section id="work">
      <SectionHead
        kicker="02 / Selected work"
        title={<>Problems in.<br />Solutions out.</>}
        description="Practical software built around real workflows, with attention to reliability, maintainability and delivery."
      />
      <div className={styles.grid}>
        {projects.map((p) => <ProjectCard key={p.num} {...p} />)}
      </div>
    </section>
  );
}