import type { Metadata } from "next";
import Link from "next/link";
import Card from "@/app/_components/ui/card/Card";
import ObservationForm from "@/app/celestial-objects/detail/[objectID]/observation/_components/form/observationForm";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Celestial Objects - Add New Observation",
};

export default async function createNewObservationPage({
  params,
  searchParams,
}: {
  params: Promise<{ objectID: number }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { objectID } = await params;
  const { ngc, name, callbackPage } = await searchParams;

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h2>
          Add a New Observation for Object {ngc}
          {name ? ` (${name})` : ""}
        </h2>

        <Link
          href={
            callbackPage
              ? `/celestial-objects/detail/${objectID}?callbackPage=${callbackPage}`
              : `/celestial-objects/detail/${objectID}`
          }>{`< back`}</Link>

        <Card>
          <ObservationForm objectId={objectID} />
        </Card>
      </main>
    </div>
  );
}
