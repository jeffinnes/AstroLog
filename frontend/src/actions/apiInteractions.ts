"use server";

import type { CelestialObject, Observation } from "@/types/sharedTypes";
import { redirect } from "next/navigation";
const apiUrl = process.env.api_url;

export async function getCelestialObjects(
  limit: number,
  offset: number
): Promise<CelestialObject[]> {
  try {
    const data = await fetch(
      `${apiUrl}/objects?limit=${limit}&offset=${offset}`,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    const celestialObjects = await data.json();

    return celestialObjects;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

export async function getCelestialObjectDetails(objectID: number): Promise<{
  celestialObjectDetail: CelestialObject;
  observations: Observation[];
}> {
  try {
    // Get the details for the requested object
    const objectData = await fetch(`${apiUrl}/objects/${objectID}`, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (objectData.status === 404) {
      redirect("/404");
    }

    const objectDetail = await objectData.json();

    // Get all observation records for the requested object,
    // it's okay if there are none so we don't redirect to 404 here
    const observationData = await fetch(
      `${apiUrl}/observations?celestial_object_id=${objectID}`,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    const observations = await observationData.json();

    return {
      celestialObjectDetail: objectDetail,
      observations: observations,
    };
  } catch (error) {
    console.error(error);
    throw error;
  }
}

export async function deleteCelestialObject(objectID: number) {
  try {
    const response = await fetch(`${apiUrl}/objects/${objectID}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      if (response.status === 404) {
        redirect("/404");
      }
      const errorDetail = response.json();
      throw errorDetail;
    }

    return { success: true };
  } catch (error) {
    console.error(error);
    throw error;
  }
}

export async function getObservationDetails(
  observationID: number
): Promise<Observation> {
  try {
    const observationData = await fetch(
      `${apiUrl}/observations/${observationID}`,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (observationData.status === 404) {
      redirect("/404");
    }

    const observation = await observationData.json();

    return observation;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

export async function deleteObservation(observationId: number) {
  try {
    const response = await fetch(`${apiUrl}/observations/${observationId}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      if (response.status === 404) {
        redirect("/404");
      }

      const errorDetail = response.json();
      throw errorDetail;
    }

    return { success: true };
  } catch (error) {
    console.error(error);
    throw error;
  }
}
