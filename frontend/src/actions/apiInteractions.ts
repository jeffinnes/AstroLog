"use server";

const apiUrl = process.env.api_url;

interface CelestialObject {
  right_ascension: string;
  name: string;
  apparent_magnitude: number;
  id: number;
  ngc_designation: number;
  type: string;
  declination: string;
  constellation: string;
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
