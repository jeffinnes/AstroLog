
from dotenv import load_dotenv
from sqlmodel import Field, SQLModel

load_dotenv()

class Celestial_Object(SQLModel, table=True):
  id: int | None = Field(default=None, primary_key=True)
  name: str | None = None
  ngc_designation : int
  type: str
  right_ascension: str
  declination: str
  apparent_magnitude: float
  constellation: str | None = None

