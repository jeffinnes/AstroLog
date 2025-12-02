"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  deleteCelestialObject,
  deleteObservation,
} from "@/actions/apiInteractions";

import styles from "./DeleteButton.module.css";

export default function DeleteButton({
  targetType,
  celestialObjectId,
  observationId,
}: {
  targetType: "celestial" | "observation";
  celestialObjectId: number;
  observationId?: number;
}) {
  const [deleteError, setDeleteError] = useState(false);
  const router = useRouter();

  async function handleClick() {
    try {
      switch (targetType) {
        case "celestial":
          await deleteCelestialObject(celestialObjectId);
          router.push(`/celestial-objects`);

          break;
        case "observation":
          if (!observationId) {
            setDeleteError(true);
            break;
          }

          await deleteObservation(observationId);
          router.push(`/celestial-objects/detail/${celestialObjectId}`);
          break;

        default:
          break;
      }
    } catch (error) {
      setDeleteError(true);
    }
  }
  return (
    <>
      <button className={styles.dangerButton} onClick={handleClick}>
        Delete
      </button>
      {deleteError && (
        <p>An error occured while performing the delete action.</p>
      )}
    </>
  );
}
