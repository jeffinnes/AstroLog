import type { CelestialObject } from "@/types/sharedTypes";
import { redirect } from "next/navigation";

/* id: number;
  ngc_designation: number;
  name: string | null;
  type: string;
  right_ascension: string;
  declination: string;
  apparent_magnitude: number; */

export default function CelestialObjectsForm({
  celestialObject,
}: {
  celestialObject?: CelestialObject;
}) {
  async function sendObjectData(formData: FormData) {
    "use server";
    const apiUrl = process.env.api_url;

    try {
      // Normally I would do server & client side validation using Yup
      if (celestialObject) {
        // Update an existing object's data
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
      } else {
        // Send the new object's data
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
      }
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <form action={sendObjectData}>
      <label htmlFor='ngcDesignation'>NGC Designation</label>
      <input type='text' name='ngcDesignation' required />

      <label htmlFor='objectName'>Name</label>
      <input type='text' name='objectName' />

      <label htmlFor='type'>Type</label>
      <input type='text' name='type' required />

      <label htmlFor='rightAscension'>Right Ascension</label>
      <input type='text' name='rightAscension' required />

      <label htmlFor='declination'>Declination</label>
      <input type='text' name='declination' required />

      <label htmlFor='constellation'>Constellation</label>
      <input type='text' name='constellation' />

      <label htmlFor='apparentMagnitude'>Apparent Magnitude</label>
      <input type='number' step={0.01} name='apparentMagnitude' required />

      <button type='submit'>Submit</button>
    </form>
  );
}
