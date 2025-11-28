import Card from "@/app/_components/ui/card/Card";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <Card>
        <h1 className={styles.headerText}>AstroLog</h1>
      </Card>
    </header>
  );
}
