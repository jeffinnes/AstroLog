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
# Note the type hint in the function def tells FastAPI what is expected and enables automatic conversion
@app.get('/objects/{object_id}',
         tags = ['Celestial Objects'],
         name = 'Get Celestial Object by ID',
         description = 'Returns a Celestial Object from the database if one exists with matching ID')
def getOneObject(object_id: int):
  with Session(engine) as session:
    statement = select(Celestial_Object).where(Celestial_Object.id == object_id)
    results = session.exec(statement).all()
    return results

# POST endpoint for creating celestial objects
@app.post('/objects/add',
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
@app.put('/objects/{object_id}',
         tags = ['Celestial Objects'],
         name = 'Update Existing Celestial Object',
         description = 'Updates the Celestial Object record in the database with the matching ID. If an object with this ID does not exist it will return a 404 error.')
def updateObjectRecord(object_id: int, updatedObjectData: Celestial_Object,):
  with Session(engine) as session:
    statement = select(Celestial_Object).where(Celestial_Object.id == object_id)
    celObject = session.exec(statement).first()

    # Check that the object to update exists
    if not celObject:
      raise HTTPException(status_code = 404, detail = 'Celestial object not found')

    # Update the object
    celObject.name = updatedObjectData.name
    celObject.ngc_designation = updatedObjectData.ngc_designation
    celObject.type = updatedObjectData.type
    celObject.right_ascension = updatedObjectData.right_ascension
    celObject.declination = updatedObjectData.declination
    celObject.apparent_magnitude = updatedObjectData.apparent_magnitude
    celObject.constellation = updatedObjectData.constellation

    session.add(celObject)
    session.commit()
    session.refresh(celObject)
    return celObject

# ToDo DELETE endpoint for deleting celestial objects
@app.delete('/objects/{object_id}',
            status_code=204,
            tags = ['Celestial Objects'],
            name = 'Delete a Celestial Object',
            description = 'Deletes a Celestial Object from the database (not the universe) with the matching ID. If an object with this ID does not exist it will return a 404 error.')
def deleteObjectRecord(object_id: int):
  with Session(engine) as session:
    # Select the object from the database
    statement = select(Celestial_Object).where(Celestial_Object.id == object_id)
    celObject = session.exec(statement).first()

    # Check that the object to delete exists
    if not celObject:
      raise HTTPException(status_code = 404, detail = 'Celestial object not found')

    # Delete the selected object
    session.delete(celObject)
    session.commit()