import type { Metadata } from "next";
import Link from "next/link";
import Card from "@/app/_components/ui/card/Card";
import DeleteButton from "@/app/celestial-objects/_components/deleteButton/DeleteButton";
import styles from "./page.module.css";

import { getObservationDetails } from "@/actions/apiInteractions";

export const metadata: Metadata = {
  title: "Celestial Objects - Delete Observations",
};

export default async function deleteObjectPage({
  params,
  searchParams,
}: {
  params: Promise<{ objectID: number; observationID: number }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { objectID, observationID } = await params;
  const { ngc, name } = await searchParams;
  const callbackPage = (await searchParams).callbackPage;

  const observation = await getObservationDetails(observationID);

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h2>
          Delete Observation for Object {ngc}
          {name ? ` (${name})` : ""}
        </h2>

        <Card>
          <p className={styles.warningText}>
            Are you sure you wish to delete this observation for Object {ngc}
            {name ? ` (${name})` : ""} made on {observation.observation_date}?
          </p>
          <p className={styles.warningText}>This action cannot be reversed!!</p>

          <div className={styles.userActionWrapper}>
            <DeleteButton
              targetType='observation'
              celestialObjectId={objectID}
              observationId={observationID}
            />
            <Link
              className='linkAsButton'
              href={`/celestial-objects/detail/${objectID}${callbackPage ? `?callbackPage=${callbackPage}` : ""}`}>
              Go Back!
            </Link>
          </div>
        </Card>
      </main>
    </div>
  );
}
