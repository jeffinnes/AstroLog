import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h2>Welcome to AstroLog!</h2>
        <p>
          Keep a log of you observastions of various&#42; celestial objects!
        </p>
        <p className={styles.disclaimer}>
          &#42;AstroLog currently only supports logging for objects listed in
          the New General Catalogue.
        </p>
      </main>
    </div>
  );
}
