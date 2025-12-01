import type { Observation } from "@/types/sharedTypes";
import { redirect } from "next/navigation";

import styles from "./observationForm.module.css";

export default async function ObservationForm({
  observation,
  objectId,
  callbackPage,
}: {
  observation?: Observation;
  objectId: number;
  callbackPage: string | undefined;
}) {
  async function sendObservationData(formData: FormData) {
    "use server";
    const apiUrl = process.env.api_url;

    if (observation) {
      try {
        const result = await fetch(`${apiUrl}/observations/${observation.id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            observation_date: formData.get("observationDate"),
            location_name: formData.get("locationName"),
            latitude: formData.get("latitude"),
            longitude: formData.get("longitude"),
            seeing_conditions: formData.get("seeingConditions"),
            equipment: formData.get("equipment"),
            notes: formData.get("notes"),
            celestial_obj_id: objectId,
          }),
        });

        if (!result.ok) {
          const resBody = await result.json();
          throw new Error(
            `Failed to update the observation. Server sent: ${resBody.detail.msg}`
          );
        }
      } catch (error) {
        console.log(error);
      }
    } else {
      try {
        const result = await fetch(`${apiUrl}/observations`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            observation_date: formData.get("observationDate"),
            location_name: formData.get("locationName"),
            latitude: formData.get("latitude"),
            longitude: formData.get("longitude"),
            seeing_conditions: formData.get("seeingConditions"),
            equipment: formData.get("equipment"),
            notes: formData.get("notes"),
            celestial_obj_id: objectId,
          }),
        });

        if (!result.ok) {
          const resBody = await result.json();
          throw new Error(
            `Failed to update the observation. Server sent: ${resBody.detail.msg}`
          );
        }
      } catch (error) {
        console.log(error);
      }
    }

    redirect(
      `/celestial-objects/detail/${objectId}${callbackPage ? `?callbackPage=${callbackPage}` : ""}`
    );
  }

  return (
    <form action={sendObservationData} className={styles.formGrid}>
      <label htmlFor='observationDate'>Observation Date</label>
      <input
        type='date'
        name='observationDate'
        defaultValue={
          observation?.observation_date ? observation.observation_date : ""
        }
        required
      />

      <label htmlFor='locationName'>location Name</label>
      <input
        type='text'
        name='locationName'
        defaultValue={
          observation?.location_name ? observation.location_name : ""
        }
        required
      />

      <label htmlFor='latitude'>Latitude</label>
      <input
        type='number'
        name='latitude'
        min='-90'
        max='90'
        step='0.0001'
        defaultValue={observation?.latitude ? observation.latitude : 0.0}
      />

      <label htmlFor='longitude'>Longitude</label>
      <input
        type='number'
        name='longitude'
        min='-180'
        max='180'
        step='0.0001'
        defaultValue={observation?.longitude ? observation.longitude : 0.0}
      />

      <label htmlFor='seeingConditions'>Seeing Conditions</label>
      <input
        type='text'
        name='seeingConditions'
        defaultValue={
          observation?.seeing_conditions ? observation.seeing_conditions : ""
        }
      />

      <label htmlFor='equipment'>Equipment</label>
      <input
        type='text'
        name='equipment'
        defaultValue={observation?.equipment ? observation.equipment : ""}
      />

      <label htmlFor='notes'>Notes</label>
      <textarea
        name='notes'
        defaultValue={observation?.notes ? observation.notes : ""}
      />

      <button type='submit'>Submit</button>
    </form>
  );
}
