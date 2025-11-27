import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

import { getCelestialObjectDetails } from "@/actions/apiInteractions";

export const metadata: Metadata = {
  title: "Celestial Objects",
  description: "Explore celestial objects to review logged observations",
};

export default async function CelestialObjectsDetailPage({
  params,
}: {
  params: Promise<{ objectID: number }>;
}) {
  const { objectID } = await params;

  const { celestialObjectDetail, observations } =
    await getCelestialObjectDetails(objectID);

  console.log("celestialObjectDetail: ", celestialObjectDetail);
  console.log("observations: ", observations);
}
