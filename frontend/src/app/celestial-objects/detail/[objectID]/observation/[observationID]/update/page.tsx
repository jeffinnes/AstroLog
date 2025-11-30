import type { Metadata } from "next";
import Link from "next/link";
import { getObservationDetails } from "@/actions/apiInteractions";
import Card from "@/app/_components/ui/card/Card";
import ObservationForm from "@/app/celestial-objects/detail/[objectID]/observation/_components/form/observationForm";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Celestial Objects - Edit Observation",
};

export default async function editObservationPage({
  params,
  searchParams,
}: {
  params: Promise<{ objectID: number; observationID: number }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { objectID, observationID } = await params;
  const { ngc, name, callbackPage } = await searchParams;

  const observation = await getObservationDetails(observationID);

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h2>
          Update Observation for Object {ngc}
          {name ? ` (${name})` : ""}
        </h2>

        <Link
          href={
            callbackPage
              ? `/celestial-objects/detail/${objectID}?callbackPage=${callbackPage}`
              : `/celestial-objects/detail/${objectID}`
          }>{`< back`}</Link>

        <Card>
          <ObservationForm objectId={objectID} observation={observation} />
        </Card>
      </main>
    </div>
  );
}
