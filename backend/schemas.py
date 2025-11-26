from datetime import date
from sqlmodel import Field, SQLModel

# Note: Input and output classes are used to avoid needing to include a null ID on input actions
# Celetial Object classes
class Celestial_Object_Input(SQLModel):
  name: str | None = None
  ngc_designation : int
  type: str
  right_ascension: str
  declination: str
  apparent_magnitude: float
  constellation: str | None = None

class Celestial_Object(Celestial_Object_Input, table = True):
  id: int | None = Field(default = None, primary_key = True)
  
# Observation classes
class Observation_Input(SQLModel):
  observation_date: date
  location_name: str
  latitude: str | None
  longitude: str | None
  seeing_conditions: str | None
  equipment: str | None
  notes: str | None
  celestial_obj_id: int

class Observation(Observation_Input, table = True):
  id: int | None = Field(default = None, primary_key = True)
  celestial_obj_id: int = Field(foreign_key = 'celestial_object.id')