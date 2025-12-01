import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

import { getCelestialObjects } from "@/actions/apiInteractions";

export const metadata: Metadata = {
  title: "Celestial Objects",
  description: "Explore celestial objects to review logged observations",
};

export default async function CelestialObjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const limit = 5; // In a real app this would be user configurable, set to five to force pagination for demo.
  let offset = 0;
  let page = 1; // Starting at 1 instead of 0 for user experience

  const pageParam = (await searchParams).page;

  if (pageParam && !Array.isArray(pageParam)) {
    page = parseInt(pageParam);

    // If the user hard coded a value lower than 1 or a non-int, set the page number to 1
    if (page < 1) {
      page = 1;
    }
  }

  offset = limit * (page - 1);

  const celestialObjects = await getCelestialObjects(limit, offset);

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h2>Celestial Objects</h2>

        <Link
          className='linkAsButton'
          href={`/celestial-objects/add-new?callbackPage=${page}`}>
          Add New Object
        </Link>

        <table>
          <thead>
            <tr>
              <th>NGC Designation</th>
              <th>Name</th>
              <th>Type</th>
              <th>Constellation</th>
            </tr>
          </thead>

          <tbody>
            {celestialObjects.map((celObject) => {
              return (
                <tr key={celObject.id}>
                  <td className={styles.objectsCell}>
                    <Link
                      href={`/celestial-objects/detail/${celObject.id}?callbackPage=${page}`}>
                      {celObject.ngc_designation}
                    </Link>
                  </td>
                  <td className={styles.objectsCell}>
                    <Link
                      href={`/celestial-objects/detail/${celObject.id}?callbackPage=${page}`}>
                      {celObject.name}
                    </Link>
                  </td>
                  <td className={styles.objectsCell}>{celObject.type}</td>
                  <td className={styles.objectsCell}>
                    {celObject.constellation}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div className={styles.paginationControls}>
          {page > 1 && (
            <Link href={`/celestial-objects?page=${page - 1}`}>Previous</Link>
          )}
          <p className={styles.pageIndicator}>Page: {page}</p>
          {celestialObjects.length >= limit && (
            <Link href={`/celestial-objects?page=${page + 1}`}>Next</Link>
          )}
        </div>
      </main>
    </div>
  );
}
