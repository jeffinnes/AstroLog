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
  const { ngc, name } = await searchParams;

  // Because the form is only set up to deal with a string type callbackPage,
  // we check to see if callbackPage is an array and only use the first variable
  // This has been deemed an acceptable solution to the typing issue because
  // for this demo, only the user manipulating the URL would result in an array
  let callbackPage = (await searchParams).callbackPage;
  if (Array.isArray(callbackPage)) {
    callbackPage = callbackPage[0];
  }

  const observation = await getObservationDetails(observationID);

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h2>
          Update Observation for Object {ngc}
          {name ? ` (${name})` : ""}
        </h2>

        <Link
          className='linkAsButton'
          href={`/celestial-objects/detail/${objectID}${callbackPage ? `?callbackPage=${callbackPage}` : ""}`}>{`< back`}</Link>

        <Card>
          <ObservationForm
            objectId={objectID}
            observation={observation}
            callbackPage={callbackPage}
          />
        </Card>
      </main>
    </div>
  );
}
