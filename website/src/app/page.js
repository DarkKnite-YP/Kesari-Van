import styles from './page.module.css';
import Link from 'next/link';

export default function Home() {
  return (
    <div className={styles.container}>
      <section className={`${styles.hero} fade-in`}>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>
            Welcome to an orchard that is writing its next season.
          </h1>
          <p className={`${styles.subtitle} fade-in-slow`}>
            Every mango you have ever eaten... once looked like this.
          </p>
          <div className={styles.hint}>
            <p>This flower may become someone's summer.</p>
          </div>
        </div>
      </section>

      <section className={styles.experience}>
        <div className={styles.cardContainer}>
          <div className={styles.card}>
            <h2>Taste the Harvest</h2>
            <p>Experience the finest naturally nurtured Gir Kesar mangoes.</p>
            <Link href="/shop" className={styles.actionBtn}>Buy Mango Boxes</Link>
          </div>
          <div className={styles.card}>
            <h2>Join the Season</h2>
            <p>Adopt a living tree and watch your story grow with it.</p>
            <Link href="/adopt" className={styles.actionBtn}>Adopt a Tree</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
