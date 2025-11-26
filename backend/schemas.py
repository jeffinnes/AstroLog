from sqlmodel import Field, SQLModel

# Input and output classes are used to avoid needing to include a null ID on input actions
class Celestial_Object_Input(SQLModel):
  name: str | None = None
  ngc_designation : int
  type: str
  right_ascension: str
  declination: str
  apparent_magnitude: float
  constellation: str | None = None

class Celestial_Object_Output(Celestial_Object_Input):
  id: int

class Celestial_Object(Celestial_Object_Input, table=True):
  id: int | None = Field(default=None, primary_key=True)
  