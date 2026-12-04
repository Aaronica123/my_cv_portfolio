import SectionHead from './SectionHead';
import PlayCard from './PlayCard';
import { playItems } from '@/data/content';
import styles from '@/styles/Beyond.module.css';

export default function Beyond() {
  return (
    <section id="beyond">
      <SectionHead
        kicker="05 / Outside the IDE"
        title={<>Different arenas.<br />Same mindset.</>}
        description="Good engineering and good play have something in common: pattern recognition, patience and the confidence to make a move."
      />
      <div className={styles.grid}>
        {playItems.map((p) => <PlayCard key={p.title} {...p} />)}
      </div>
    </section>
  );
}