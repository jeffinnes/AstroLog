import type { Metadata } from "next";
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
  let page = (await searchParams).page;

  if (!page) {
    page = "0";
  }

  if (!Array.isArray(page)) {
    offset = limit * parseInt(page);
  }

  const celestialObjects = await getCelestialObjects(limit, offset);

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h2>Celestial Objects</h2>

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
                  <td>{celObject.ngc_designation}</td>
                  <td>{celObject.name}</td>
                  <td>{celObject.type}</td>
                  <td>{celObject.constellation}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </main>
    </div>
  );
}
