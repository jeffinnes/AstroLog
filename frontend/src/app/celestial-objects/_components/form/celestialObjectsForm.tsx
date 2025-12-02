import type { CelestialObject } from "@/types/sharedTypes";
import { redirect } from "next/navigation";

import styles from "./celestialObjectsForm.module.css";

export default function CelestialObjectsForm({
  celestialObject,
  callbackPage,
}: {
  celestialObject?: CelestialObject;
  callbackPage?: string | undefined;
}) {
  async function sendObjectData(formData: FormData) {
    "use server";
    const apiUrl = process.env.api_url;

    // Normally I would do server & client side validation using Yup
    if (celestialObject) {
      // Update an existing object's data
      try {
        const result = await fetch(`${apiUrl}/objects/${celestialObject.id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: formData.get("objectName"),
            ngc_designation: formData.get("ngcDesignation"),
            type: formData.get("type"),
            right_ascension: formData.get("rightAscension"),
            declination: formData.get("declination"),
            apparent_magnitude: formData.get("apparentMagnitude"),
            constellation: formData.get("constellation"),
          }),
        });

        if (!result.ok) {
          const resBody = await result.json();
          throw new Error(
            `Failed to update update object with NGC Designation ${formData.get("ngcDesignation")} and DB ID of ${celestialObject.id}. Server Sent: ${resBody.detail.msg}`
          );
        }
      } catch (error) {
        console.log(error);
      }

      // Remember, Next uses an error internally to handle the redirect
      // so this cannot go inside the try block
      if (callbackPage) {
        redirect(
          `/celestial-objects/detail/${celestialObject.id}${callbackPage ? `?callbackPage=${callbackPage}` : ""}`
        );
      }

      redirect(`/celestial-objects/detail/${celestialObject.id}`);
    } else {
      // Send the new object's data
      try {
        const result = await fetch(`${apiUrl}/objects`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: formData.get("objectName"),
            ngc_designation: formData.get("ngcDesignation"),
            type: formData.get("type"),
            right_ascension: formData.get("rightAscension"),
            declination: formData.get("declination"),
            apparent_magnitude: formData.get("apparentMagnitude"),
            constellation: formData.get("constellation"),
          }),
        });

        if (!result.ok) {
          const resBody = await result.json();
          throw new Error(
            `Failed to update object with NGC Designation ${formData.get("ngcDesignation")}. Server Sent: ${resBody.detail.msg}`
          );
        }
      } catch (error) {
        console.log(error);
      }

      // Remember, Next uses an error internally to handle the redirect
      // so this cannot go inside the try block
      redirect(
        `/celestial-objects${callbackPage ? `?callbackPage=${callbackPage}` : ""}`
      );
    }
  }

  return (
    <form action={sendObjectData} className={styles.formGrid}>
      <label htmlFor='ngcDesignation'>NGC Designation</label>
      <input
        type='text'
        name='ngcDesignation'
        required
        defaultValue={
          celestialObject?.ngc_designation
            ? celestialObject.ngc_designation
            : ""
        }
      />

      <label htmlFor='objectName'>Name</label>
      <input
        type='text'
        name='objectName'
        defaultValue={celestialObject?.name ? celestialObject.name : ""}
      />

      <label htmlFor='type'>Type</label>
      <input
        type='text'
        name='type'
        required
        defaultValue={celestialObject?.type ? celestialObject.type : ""}
      />

      <label htmlFor='rightAscension'>Right Ascension</label>
      <input
        type='text'
        name='rightAscension'
        required
        defaultValue={
          celestialObject?.right_ascension
            ? celestialObject.right_ascension
            : ""
        }
      />

      <label htmlFor='declination'>Declination</label>
      <input
        type='text'
        name='declination'
        required
        defaultValue={
          celestialObject?.declination ? celestialObject.declination : ""
        }
      />

      <label htmlFor='constellation'>Constellation</label>
      <input
        type='text'
        name='constellation'
        defaultValue={
          celestialObject?.constellation ? celestialObject.constellation : ""
        }
      />

      <label htmlFor='apparentMagnitude'>Apparent Magnitude</label>
      <input
        type='number'
        step={0.01}
        name='apparentMagnitude'
        required
        defaultValue={
          celestialObject?.apparent_magnitude
            ? celestialObject.apparent_magnitude
            : ""
        }
      />

      <button type='submit'>Submit</button>
    </form>
  );
}
