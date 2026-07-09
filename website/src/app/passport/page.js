import styles from './passport.module.css';

export default function Passport() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className="fade-in">Mango Passport</h1>
        <p className="fade-in-slow">Your history with Kesari Van.</p>
      </div>

      <div className={styles.passportCard}>
        <div className={styles.ownerInfo}>
          <h2>Family Member</h2>
          <div className={styles.stats}>
            <div className={styles.stat}>
              <span>Member Since</span>
              <strong>2026</strong>
            </div>
            <div className={styles.stat}>
              <span>Trees Adopted</span>
              <strong>3</strong>
            </div>
            <div className={styles.stat}>
              <span>Total Harvest</span>
              <strong>118 kg</strong>
            </div>
            <div className={styles.stat}>
              <span>Favorite Tree</span>
              <strong>KV-214</strong>
            </div>
            <div className={styles.stat}>
              <span>Next Harvest</span>
              <strong>184 Days</strong>
            </div>
          </div>
        </div>
        
        <div className={styles.achievements}>
          <h3>Achievements</h3>
          <ul className={styles.badges}>
            <li>🌱 First Season</li>
            <li>🥭 Mango Lover</li>
            <li>🌳 Tree Parent</li>
            <li>👨‍🌾 Orchard Visitor</li>
            <li>👀 Weekly Watcher</li>
          </ul>
        </div>
      </div>
      
      <div className={styles.timeline}>
        <h3>Your Living Timeline</h3>
        <div className={styles.timelineItem}>
          <div className={styles.date}>May 2027</div>
          <div className={styles.event}>Harvested 35kg from Kesari Aangan 021.</div>
        </div>
        <div className={styles.timelineItem}>
          <div className={styles.date}>March 2027</div>
          <div className={styles.event}>Visited the farm. Checked flowering on adopted tree.</div>
        </div>
        <div className={styles.timelineItem}>
          <div className={styles.date}>February 2027</div>
          <div className={styles.event}>Adopted Kesari Aangan 021.</div>
        </div>
      </div>
    </div>
  );
}
