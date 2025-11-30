import type { Metadata } from "next";
import Link from "next/link";
import Card from "@/app/_components/ui/card/Card";
import styles from "./page.module.css";
import CelestialObjectsForm from "../../../_components/form/celestialObjectsForm";

import { getCelestialObjectDetails } from "@/actions/apiInteractions";

export const metadata: Metadata = {
  title: "Celestial Objects - Update Object",
};

export default async function updateObjectPage({
  params,
  searchParams,
}: {
  params: Promise<{ objectID: number }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { objectID } = await params;
  let callbackPage = (await searchParams).callbackPage;

  if (Array.isArray(callbackPage)) {
    callbackPage = callbackPage[0];
  }

  // Get the latest data for the object
  const { celestialObjectDetail } = await getCelestialObjectDetails(objectID);

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h2>
          Update Celestial Object - {celestialObjectDetail.ngc_designation}{" "}
          {celestialObjectDetail.name ? `(${celestialObjectDetail.name})` : ""}
        </h2>
        <Link
          href={
            callbackPage
              ? `/celestial-objects/detail/${objectID}?callbackPage=${callbackPage}`
              : `/celestial-objects/detail/${objectID}`
          }>{`< back`}</Link>
        <Card>
          <CelestialObjectsForm
            celestialObject={celestialObjectDetail}
            callbackPage={callbackPage}
          />
        </Card>
      </main>
    </div>
  );
}
