import type { Metadata } from "next";
import Link from "next/link";
import Card from "@/app/_components/ui/card/Card";
import styles from "./page.module.css";

import { getCelestialObjectDetails } from "@/actions/apiInteractions";

export const metadata: Metadata = {
  title: "Celestial Objects",
  description: "Explore celestial objects to review logged observations",
};

export default async function CelestialObjectsDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ objectID: number }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { objectID } = await params;
  const callbackPage = (await searchParams).callbackPage;

  const { celestialObjectDetail, observations } =
    await getCelestialObjectDetails(objectID);

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h2>Celestial Object Detail Info</h2>
        <Link
          className='linkAsButton'
          href={
            callbackPage
              ? `/celestial-objects?page=${callbackPage}`
              : `/celestial-objects`
          }>{`< back`}</Link>
        <Card>
          <div className={styles.userActionsWrapper}>
            <Link
              className='linkAsButton'
              href={`/celestial-objects/detail/${celestialObjectDetail.id}/update${callbackPage ? `?callbackPage=${callbackPage}` : ""}`}>
              Edit
            </Link>

            <Link
              className='linkAsButton'
              href={`/celestial-objects/detail/${celestialObjectDetail.id}/delete${callbackPage ? `?callbackPage=${callbackPage}` : ""}`}>
              Delete
            </Link>
          </div>
          <div className={styles.informationWrapper}>
            <h3>Information</h3>
            <p>
              <span className={styles.label}>NGC Designation:</span>{" "}
              {celestialObjectDetail.ngc_designation}
            </p>
            <p>
              <span className={styles.label}>Name:</span>{" "}
              {celestialObjectDetail.name || "[No Name Logged]"}
            </p>
            <p>
              <span className={styles.label}>Type:</span>{" "}
              {celestialObjectDetail.type}
            </p>
            <p>
              <span className={styles.label}>Apparent magnitude:</span>{" "}
              {celestialObjectDetail.apparent_magnitude}
            </p>
          </div>

          <div className={styles.locationWrappers}>
            <h3>Location</h3>
            <p>
              <span className={styles.label}>Constellation:</span>{" "}
              {celestialObjectDetail.constellation}
            </p>
            <p>
              <span className={styles.label}>Right ascension:</span>{" "}
              {celestialObjectDetail.right_ascension}
            </p>
            <p>
              <span className={styles.label}>Declination:</span>{" "}
              {celestialObjectDetail.declination}
            </p>
          </div>
        </Card>

        <Card>
          <div className={styles.observationSectionWrapper}>
            <h3>Past Observations</h3>
            <Link
              className='linkAsButton'
              href={`/celestial-objects/detail/${objectID}/observation/add-new?ngc=${celestialObjectDetail.ngc_designation}${celestialObjectDetail.name ? `&name=${celestialObjectDetail.name}` : ""}${callbackPage ? `&callbackPage=${callbackPage}` : ""}`}>
              Log Observation
            </Link>

            <div className={styles.logWrapper}>
              {observations.map((observation) => {
                return (
                  <div key={observation.id} className={styles.observation}>
                    <p>
                      <span className={styles.label}>Observation Date:</span>{" "}
                      {observation.observation_date}
                    </p>
                    <p>
                      <span className={styles.label}>Location:</span>{" "}
                      {observation.location_name}
                    </p>
                    <p>
                      <span className={styles.label}>Lat/Lon:</span>{" "}
                      {observation.latitude}, {observation.longitude}
                    </p>
                    <p>
                      <span className={styles.label}>Seeing Conditions:</span>{" "}
                      {observation.seeing_conditions}
                    </p>
                    <p>
                      <span className={styles.label}>Equipment:</span>{" "}
                      {observation.equipment}
                    </p>
                    <p>
                      <span className={styles.label}>Notes:</span>{" "}
                      {observation.notes}
                    </p>

                    <Link
                      className='linkAsButton'
                      href={`/celestial-objects/detail/${objectID}/observation/${observation.id}/update?ngc=${celestialObjectDetail.ngc_designation}${celestialObjectDetail.name ? `&name=${celestialObjectDetail.name}` : ""}${callbackPage ? `&callbackPage=${callbackPage}` : ""}`}>
                      Edit
                    </Link>

                    <Link
                      className='linkAsButton'
                      href={`/celestial-objects/detail/${objectID}/observation/${observation.id}/delete?ngc=${celestialObjectDetail.ngc_designation}${celestialObjectDetail.name ? `&name=${celestialObjectDetail.name}` : ""}${callbackPage ? `&callbackPage=${callbackPage}` : ""}`}>
                      Delete
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
}
