import styles from '@/styles/SectionHead.module.css';

export default function SectionHead({
  kicker,
  title,
  description,
}: {
  kicker: string;
  title: React.ReactNode;
  description: string;
}): React.JSX.Element {
  return (
    <div className={styles.head}>
      <div>
        <div className={styles.kicker}>{kicker}</div>
        <h2>{title}</h2>
      </div>
      <p>{description}</p>
    </div>
  );
}