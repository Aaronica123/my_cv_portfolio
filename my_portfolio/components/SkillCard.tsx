import styles from '@/styles/SkillCard.module.css';

export default function SkillCard({
  icon,
  title,
  items,
}: {
  icon: string;
  title: string;
  items: string;
}): React.JSX.Element {
  return (
    <div className={styles.card}>
      <div className={styles.icon}>{icon}</div>
      <h3>{title}</h3>
      <p>{items}</p>
    </div>
  );
}