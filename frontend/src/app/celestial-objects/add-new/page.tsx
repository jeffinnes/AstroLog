import type { Metadata } from "next";
import Link from "next/link";
import Card from "@/app/_components/ui/card/Card";
import styles from "./page.module.css";
import CelestialObjectsForm from "../_components/form/celestialObjectsForm";

export const metadata: Metadata = {
  title: "Celestial Objects - Add New Object",
};

export default async function createNewObjectPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { callbackPage } = await searchParams;

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h2>Add a New Celestial Object</h2>

        <Link
          className='linkAsButton'
          href={
            callbackPage
              ? `/celestial-objects?page=${callbackPage}`
              : `/celestial-objects`
          }>{`< back`}</Link>

        <Card>
          <CelestialObjectsForm />
        </Card>
      </main>
    </div>
  );
}
