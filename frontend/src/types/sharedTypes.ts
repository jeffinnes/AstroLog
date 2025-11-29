export interface CelestialObject {
  id: number;
  ngc_designation: number;
  name: string | null;
  type: string;
  right_ascension: string;
  declination: string;
  apparent_magnitude: number;
  constellation: string | null;
}

export interface Observation {
  id: number;
  observation_date: string;
  location_name: string;
  latitude: string | null;
  longitude: string | null;
  seeing_conditions: string | null;
  equipment: string | null;
  notes: string | null;
  celestial_obj_id: number;
}
