import Link from "next/link";
import Card from "@/app/_components/ui/card/Card";
import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <nav className={styles.nav}>
      <Card>
        <h2 className={styles.navTitle}>Navigation</h2>
        <ul className={styles.navList}>
          <li>
            <Link href={"/"}>Home</Link>
          </li>
          <li>
            <Link href={"/celestial-objects"}>Celestial Objects</Link>
          </li>
        </ul>
      </Card>
    </nav>
  );
}
