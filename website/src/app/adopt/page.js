import styles from './adopt.module.css';

export default function Adopt() {
  return (
    <div className={styles.container}>
      <div className={styles.hero}>
        <h1 className="fade-in">Adopt a Living Story.</h1>
        <p className="fade-in-slow">Become part of the orchard.</p>
      </div>

      <div className={styles.content}>
        <div className={styles.treeProfile}>
          <h2>Tree KV-184</h2>
          <div className={styles.specs}>
            <div className={styles.spec}>
              <span>Age</span>
              <strong>3 Years</strong>
            </div>
            <div className={styles.spec}>
              <span>Expected Harvest</span>
              <strong>May 2027</strong>
            </div>
            <div className={styles.spec}>
              <span>Estimated Yield</span>
              <strong>25–35 kg</strong>
            </div>
            <div className={styles.spec}>
              <span>Current Stage</span>
              <strong>Flowering</strong>
            </div>
          </div>
          
          <div className={styles.benefits}>
            <h3>Included in Adoption</h3>
            <ul>
              <li>Weekly Updates</li>
              <li>Farm Visit</li>
              <li>Harvest Ownership 100%</li>
            </ul>
          </div>

          <button className={styles.adoptBtn}>Reserve This Tree</button>
        </div>

        <div className={styles.story}>
          <h2>This season, one of these trees could be yours.</h2>
          <p>
            When you adopt a tree at Kesari Van, you are not just pre-ordering mangoes. 
            You are joining a journey. You will receive weekly updates of your tree, 
            watch the flowers bloom, and see the fruit grow.
          </p>
          <p>
            Nature doesn't hurry. Neither do we. A mango cannot be rushed. 
            It needs sunlight. Healthy soil. Water. Time. And someone willing to wait.
          </p>
        </div>
      </div>
    </div>
  );
}
