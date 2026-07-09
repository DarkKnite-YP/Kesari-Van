import styles from './diary.module.css';

export default function Diary() {
  const diaryEntries = [
    {
      id: 1,
      date: "February 18, 2026",
      title: "The first flower of the season.",
      content: "I noticed Tree KV-217 flowering three days earlier than last year. I don't know exactly why yet. Maybe the cooler nights helped. I'll keep watching.",
      type: "Observation"
    },
    {
      id: 2,
      date: "March 5, 2026",
      title: "Unexpected rain.",
      content: "It rained just before sunrise today. The earth is darker. The leaves are still wet. The whole orchard smells alive.",
      type: "Weather"
    },
    {
      id: 3,
      date: "March 20, 2026",
      title: "Fruit bagging has begun.",
      content: "Today we started the process of protecting our tiny mangoes. It takes time, but it's the only way we can ensure they grow perfectly without relying on harsh chemicals. Patience over speed.",
      type: "Farming"
    }
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className="fade-in">The Orchard Diary</h1>
        <p className="fade-in-slow">Real, unpolished updates from the farm.</p>
      </div>

      <div className={styles.timeline}>
        {diaryEntries.map(entry => (
          <article key={entry.id} className={styles.entry}>
            <div className={styles.dateBlock}>
              <span className={styles.date}>{entry.date}</span>
              <span className={styles.type}>{entry.type}</span>
            </div>
            <div className={styles.contentBlock}>
              <h2>{entry.title}</h2>
              <p>{entry.content}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
