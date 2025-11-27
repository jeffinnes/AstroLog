import Link from "next/link";
import Card from "@/components/ui/card/Card";
import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <nav className={styles.nav}>
      <Card>
        <ul className={styles.navList}>
          <li>
            <Link href={"/"}>Home</Link>
          </li>
          <li>
            <Link href={"/celestial-objects"}>Celestial Objects</Link>
          </li>
          <li>
            <Link href={"/"}>Submit New Observation</Link>
          </li>
        </ul>
      </Card>
    </nav>
  );
}
