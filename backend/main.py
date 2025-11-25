import os
from dotenv import load_dotenv
from contextlib import asynccontextmanager
from fastapi import FastAPI, Response, HTTPException
from sqlmodel import SQLModel, Session, create_engine, select
from schemas import Celestial_Object

load_dotenv()

dbConnectionURL = os.getenv('db_url')

if dbConnectionURL is None:
  raise Exception('Database URL was not found. Please provide the url as "db_url" in the .env file.')

# Create the database connection
engine = create_engine(dbConnectionURL, echo=True)

def createDBandTables():
  SQLModel.metadata.create_all(engine)

# Use the context manager to create the DB and tables during startup
@asynccontextmanager
async def lifespan(app: FastAPI):
  createDBandTables()
  yield

app = FastAPI(
  title='Astro Log API',
  description='The Astro Log API facilitates data handling between the database and the Frontend.',
  version='1.0.0',
  lifespan=lifespan
)

@app.get('/', tags=['root'], name='Root')
def getRoot():
  return {'message': 'I am here...'}

# Endpoint to get all celestial objects
@app.get('/objects',
         tags = ['Celestial Objects'],
         name = 'Get Celestial Objects',
         description = 'Returns a list of all Celestial Objects in the database. (Not an exaustive list of all known objects)')
def getAllObjects():
  with Session(engine) as session:
    statement = select(Celestial_Object)
    results = session.exec(statement).all()
    return results

# Endpoint to get one celestial object by ID
@app.get('/objects/{object_id}',
         tags = ['Celestial Objects'],
         name = 'Get Celestial Object by ID',
         description = 'Returns a Celestial Object from the database if one exists with matching ID')
def getOneObject(object_id):
  with Session(engine) as session:
    statement = select(Celestial_Object).where(Celestial_Object.id == object_id)
    results = session.exec(statement).all()
    return results

# ToDo POST endpoint for creating celestial objects
@app.put('/objects/add',
         status_code = 201,
         tags = ['Celestial Objects'],
         name = 'Add New Celestial Object',
         description = 'Saves a new Celestial Object record to the database. If an object with the same NGC designation already exists it will return a 422 Unprocessable Content error.')
def addNewObjectRecord(newObject: Celestial_Object, response: Response):
  # Check for existing objext with thie NGC designation
  with Session(engine) as session:
    statement = select(Celestial_Object).where(Celestial_Object.ngc_designation == newObject.ngc_designation)
    results = session.exec(statement).all()
    if len(results) > 0:
      raise HTTPException(status_code = 422, detail = 'An object with this NGC Designation already exists')

  # Conflicting object not found, save the new one to the DB
  newCelestialObject = Celestial_Object(name = newObject.name,
                                        ngc_designation = newObject.ngc_designation,
                                        type = newObject.type,
                                        right_ascension = newObject.right_ascension,
                                        declination = newObject.declination,
                                        apparent_magnitude = newObject.apparent_magnitude,
                                        constellation = newObject.constellation)
  with Session(engine) as session:
    session.add(newCelestialObject)
    session.commit()
    return

# ToDo PUT endpoint for updating celestial objects

# ToDo DELETE endpoint for deleting celestial objects