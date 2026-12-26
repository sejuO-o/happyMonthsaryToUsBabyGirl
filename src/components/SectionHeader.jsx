import styles from "./SectionHeader.module.css";

export default function SectionHeader({ title, sub }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.line} />
      <h2 className={styles.title}>{title}</h2>
      {sub && <p className={styles.sub}>{sub}</p>}
    </div>
  );
}
