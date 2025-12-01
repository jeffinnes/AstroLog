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
  const { ngc, name } = await searchParams;

  // Because the form is only set up to deal with a string type callbackPage,
  // we check to see if callbackPage is an array and only use the first variable
  // This has been deemed an acceptable solution to the typing issue because
  // for this demo, only the user manipulating the URL would result in an array
  let callbackPage = (await searchParams).callbackPage;
  if (Array.isArray(callbackPage)) {
    callbackPage = callbackPage[0];
  }

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h2>
          Add a New Observation for Object {ngc}
          {name ? ` (${name})` : ""}
        </h2>

        <Link
          className='linkAsButton'
          href={`/celestial-objects/detail/${objectID}${callbackPage ? `?callbackPage=${callbackPage}` : ""}`}>{`< back`}</Link>

        <Card>
          <ObservationForm objectId={objectID} callbackPage={callbackPage} />
        </Card>
      </main>
    </div>
  );
}
