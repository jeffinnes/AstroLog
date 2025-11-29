import type { Metadata } from "next";
import Card from "@/app/_components/ui/card/Card";
import styles from "./page.module.css";
import CelestialObjectsForm from "../../../_components/form/celestialObjectsForm";

import { getCelestialObjectDetails } from "@/actions/apiInteractions";

export const metadata: Metadata = {
  title: "Celestial Objects - Update Object",
};

export default async function updateObjectPage({
  params,
}: {
  params: Promise<{ objectID: number }>;
}) {
  const { objectID } = await params;

  // Get the latest data for the object
  const { celestialObjectDetail } = await getCelestialObjectDetails(objectID);

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h2>
          Update Celestial Object - {celestialObjectDetail.ngc_designation}{" "}
          {celestialObjectDetail.name ? `(${celestialObjectDetail.name})` : ""}
        </h2>
        <Card>
          <CelestialObjectsForm celestialObject={celestialObjectDetail} />
        </Card>
      </main>
    </div>
  );
}
