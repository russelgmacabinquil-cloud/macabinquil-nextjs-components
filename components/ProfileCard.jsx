import styles from "../styles/ProfileCard.module.css";

export default function ProfileCard() {
  return (
    <section className={styles.pcBox}>
      <img
        src="PFFFP.png"
        alt="Profile"
        className={styles.pcImg}
      />
      <h3 className={styles.pcName}>Russel G. M. Macabinquil</h3>
      <p className={styles.pcAge}>Age: 22</p>
      <p className={styles.pcDesc}>Always on the court</p>
    </section>
  );
}
