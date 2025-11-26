-- Note, celestial_obj_id values will need to be changed to match IDs of records created by the celestial_object_seed.sql query

INSERT INTO observation (observation_date, location_name, latitude, longitude, seeing_conditions, equipment, notes, celestial_obj_id)
VALUES
  ('2024-03-15', 'Cherry Springs State Park', '41.6628', '-77.8211', 'Excellent', '8-inch Dobsonian telescope', 'Clear spiral structure visible, no light pollution', 37),
  ('2024-05-22', 'Backyard Observatory', '34.0522', '-118.2437', 'Fair', '70mm refractor', 'Atmospheric turbulence made details difficult', 38),
  ('2024-06-10', 'Mauna Kea Access Road', '19.8207', '-155.4680', 'Excellent', '10-inch Schmidt-Cassegrain', 'Exceptional clarity at high altitude, nebulosity clearly visible', 39),
  ('2024-07-04', 'Joshua Tree National Park', '33.8734', '-115.9010', 'Good', '15x70 binoculars', 'Easily resolved with binoculars, beautiful field of view', 43),
  ('2024-08-12', 'Local dark site', '42.3601', '-71.0589', 'Poor', '6-inch Newtonian', 'Hazy conditions, barely visible', 40),
  ('2024-09-01', 'Big Bend National Park', '29.2500', '-103.2500', 'Excellent', '12-inch Dobsonian', 'Stunning views, multiple companion galaxies visible', 41),
  ('2024-09-18', 'Atacama Desert', '-24.6282', '-70.4044', 'Excellent', '14-inch Ritchey-Chrétien', 'Best seeing conditions ever, intricate dust lanes visible', 42),
  ('2024-10-05', 'Death Valley', '36.5323', '-116.9325', 'Good', '8-inch SCT', 'Dry desert air provided good transparency', 37),
  