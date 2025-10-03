import styles from "../styles/Header.module.css";

export default function Header() {
  return (
    <header className={styles.hdrWrap}>
      <h1 className={styles.hdrMain}>My Profile</h1>
      <h2 className={styles.hdrSub}>Russel G. M. Macabinquil</h2>
    </header>
  );
}
