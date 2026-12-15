import styles from "./SkeletonCard.module.css";

export default function SkeletonCard() {
  return (
    <div className={styles.card}>
      <div className={styles.img} />
      <div className={styles.body}>
        <div className={`${styles.line} ${styles.w75}`} />
        <div className={`${styles.line} ${styles.w45}`} />
      </div>
    </div>
  );
}
