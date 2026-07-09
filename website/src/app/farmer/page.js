import styles from './farmer.module.css';

export default function Farmer() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className="fade-in">Meet Yash</h1>
        <p className="fade-in-slow">The hands behind Kesari Van.</p>
      </div>

      <div className={styles.content}>
        <div className={styles.storyText}>
          <h2>From Sugarcane to Kesar</h2>
          <p>
            In October 2023, at the age of 20, Yash took a leap of faith. A family legacy in farming became a personal mission. He transformed a sugarcane field into a modern mango orchard, planting over 900 saplings with his own hands.
          </p>
          <p>
            Kesari Van isn't managed from a distance. It's nurtured daily. You'll find Yash pruning trees, checking individual fruit bags, walking the orchard at sunrise, and experimenting with grafting to see nature do something extraordinary.
          </p>
          <p>
            This isn't a corporate operation. It's a lifelong love for mangoes, a dedication to scientific natural farming, and a deep respect for the patience required to grow something truly exceptional.
          </p>
        </div>
        
        <div className={styles.gallery}>
          <div className={`${styles.photoPlaceholder} ${styles.large}`}>
            <span>[Photo: Yash walking the orchard at sunrise]</span>
          </div>
          <div className={styles.photoGrid}>
            <div className={styles.photoPlaceholder}>
              <span>[Photo: Pruning trees]</span>
            </div>
            <div className={styles.photoPlaceholder}>
              <span>[Photo: Checking fruit bags]</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
