import styles from '@/styles/PlayCard.module.css';

export default function PlayCard({
  emoji,
  title,
  description,
}: {
  emoji: string;
  title: string;
  description: string;
}): React.JSX.Element {
  return (
    <div className={styles.card}>
      <div className={styles.emoji}>{emoji}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}