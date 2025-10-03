import styles from "../styles/SkillsList.module.css";

export default function SkillsList() {
  return (
    <section className={styles.slWrap}>
      <h3 className={styles.slTitle}>Skills</h3>
      <ul className={styles.slRow}>
        <li className={styles.slItem}>Shooting</li>
        <li className={styles.slItem}>Dribbling</li>
        <li className={styles.slItem}>Teamwork</li>
      </ul>
    </section>
  );
}
