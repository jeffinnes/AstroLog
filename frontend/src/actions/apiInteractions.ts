"use server";

const apiUrl = process.env.api_url;

interface CelestialObject {
  id: number;
  ngc_designation: number;
  name: string;
  type: string;
  right_ascension: string;
  declination: string;
  apparent_magnitude: number;
  constellation: string;
}

interface Observation {
  id: number;
  observation_date: string;
  location_name: string;
  latitude: string;
  longitude: string;
  seeing_conditions: string;
  equipment: string;
  notes: string;
  celestial_obj_id: number;
}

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

    const objectDetail = await objectData.json();

    // Get all observation records for the requested object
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
