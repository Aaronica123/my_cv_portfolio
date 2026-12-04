import styles from '@/styles/ProjectCard.module.css';

export default function ProjectCard({
  num,
  glyph,
  meta,
  title,
  description,
  tags,
}: {
  num: string;
  glyph: string;
  meta: string;
  title: string;
  description: string;
  tags: string[];
}): React.JSX.Element {
  return (
    <article className={styles.project}>
      <div className={styles.top}>
        <span className={styles.num}>{num}</span>
        <span className={styles.glyph}>{glyph}</span>
      </div>
      <div className={styles.body}>
        <div className={styles.meta}>{meta}</div>
        <h3>{title}</h3>
        <p>{description}</p>
        <div className={styles.tags}>
          {tags.map((t) => <span key={t} className={styles.tag}>{t}</span>)}
        </div>
      </div>
    </article>
  );
}