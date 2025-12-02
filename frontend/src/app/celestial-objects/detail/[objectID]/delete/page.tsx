import type { Metadata } from "next";
import Link from "next/link";
import Card from "@/app/_components/ui/card/Card";
import DeleteButton from "@/app/celestial-objects/_components/deleteButton/DeleteButton";
import styles from "./page.module.css";

import { getCelestialObjectDetails } from "@/actions/apiInteractions";

export const metadata: Metadata = {
  title: "Celestial Objects - Delete Object",
};

export default async function deleteObjectPage({
  params,
  searchParams,
}: {
  params: Promise<{ objectID: number }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  try {
    const { objectID } = await params;
    const callbackPage = (await searchParams).callbackPage;

    const { celestialObjectDetail, observations } =
      await getCelestialObjectDetails(objectID);

    return (
      <div className={styles.page}>
        <main className={styles.main}>
          <h2>
            Delete NGC {celestialObjectDetail.ngc_designation}{" "}
            {celestialObjectDetail.name
              ? `(${celestialObjectDetail.name})`
              : ""}{" "}
            ?
          </h2>

          <Card>
            <p className={styles.warningText}>
              Are you sure you wish to delete the object with NGC Designation{" "}
              {celestialObjectDetail.ngc_designation}?
            </p>
            <p className={styles.warningText}>
              {observations.length} logged observations will also be deleted.
              This action cannot be reversed!!
            </p>

            <div className={styles.userActionWrapper}>
              <DeleteButton
                targetType='celestial'
                celestialObjectId={objectID}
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
  } catch (error) {
    console.error(error);
  }
}
