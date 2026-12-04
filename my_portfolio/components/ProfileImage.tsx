import Image from 'next/image';
import styles from '@/styles/ProfileImage.module.css';
import profile from "./profile.webp"
export default function ProfileImage(): React.JSX.Element {
  return (
    <section className={styles.profile} id="profile">
      <div className={styles.frame}>
        <Image
          src={profile}
          alt="Aaron Mutua"
          fill
          
          sizes="(max-width: 1000px) 70vw, 340px"
          className={styles.image}
        />
      </div>
    </section>
  );
}