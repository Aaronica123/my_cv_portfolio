import SectionHead from './SectionHead';
import StatCard from './StatCard';
import { stats } from '@/data/content';
import styles from '@/styles/About.module.css';

export default function About() {
  return (
    <section id="about">
      <SectionHead
        kicker="01 / The mindset"
        title={<>Curious by nature.<br />Builder by choice.</>}
        description="I like the challenge of making systems work better — from automating a deployment to designing a product that solves a real-world problem."
      />
      <div className={styles.grid}>
        <div className={styles.card}>
          <p>
            Im an enthusiastic, open-minded developer with hands-on experience building real-life solutions through system automation and deployment. My work spans frontend and backend development, testing, containerization and CI/CD.
            Im currently pursuing Microsoft DevOps and Azure certifications alongside software development courses to keep sharpening my craft.
          </p>
        </div>
        <div className={styles.stats}>
          {stats.map((s) => <StatCard key={s.label} {...s} />)}
        </div>
      </div>
    </section>
  );
}