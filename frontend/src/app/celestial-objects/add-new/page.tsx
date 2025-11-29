import type { Metadata } from "next";
import Card from "@/app/_components/ui/card/Card";
import styles from "./page.module.css";
import CelestialObjectsForm from "../_components/form/celestialObjectsForm";

export const metadata: Metadata = {
  title: "Celestial Objects - Add New Object",
};

export default async function createNewObjectPage() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h2>Add a New Celestial Object</h2>
        <Card>
          <CelestialObjectsForm />
        </Card>
      </main>
    </div>
  );
}
