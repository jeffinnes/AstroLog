export interface CelestialObject {
  id: number;
  ngc_designation: number;
  name: string;
  type: string;
  right_ascension: string;
  declination: string;
  apparent_magnitude: number;
  constellation: string;
}

export interface Observation {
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
