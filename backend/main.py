import os
from dotenv import load_dotenv
from contextlib import asynccontextmanager
from fastapi import FastAPI, HTTPException 
from sqlmodel import SQLModel, Session, create_engine, select, delete
from schemas import Celestial_Object, Celestial_Object_Input, Observation_Input, Observation

load_dotenv()

dbConnectionURL = os.getenv('db_url')

if dbConnectionURL is None:
  raise Exception('Database URL was not found. Please provide the url as "db_url" in the .env file.')

# Create the database connection
engine = create_engine(dbConnectionURL, echo=False)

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

@app.get('/', tags=['Hello World'], name='Root')
def getRoot():
  return {'message': 'I am here...'}

# CELESTIAL OBJECT CRUD ENDPOINTS
# Endpoint to get all celestial objects
@app.get('/objects',
         tags = ['Celestial Objects'],
         name = 'Get Celestial Objects',
         description = 'Returns a list of all Celestial Objects in the database. (Not an exaustive list of all known objects)')
def getAllObjects(limit: int, offset: int) -> list[Celestial_Object]:
  with Session(engine) as session:
    statement = select(Celestial_Object).limit(limit).offset(offset)
    celObjects = session.exec(statement).all()
    return list(celObjects)


# Endpoint to get one celestial object by ID
# Note the type hint in the function def tells FastAPI what is expected and enables automatic conversion
@app.get('/objects/{id}',
         tags = ['Celestial Objects'],
         name = 'Get Celestial Object by ID',
         description = 'Returns a Celestial Object from the database if one exists with matching ID')
def getOneObject(id: int) -> Celestial_Object:
  with Session(engine) as session:
    statement = select(Celestial_Object).where(Celestial_Object.id == id)
    celObject = session.exec(statement).first()

    if celObject:
      return celObject
    else:
      raise HTTPException(status_code = 404, detail = 'Celestial object not found')


# Endpoint for creating celestial objects
@app.post('/objects',
         status_code = 201,
         tags = ['Celestial Objects'],
         name = 'Add New Celestial Object',
         description = 'Saves a new Celestial Object record to the database. If an object with the same NGC designation already exists it will return a 422 Unprocessable Content error.')
def addNewObjectRecord(newObject: Celestial_Object_Input) -> Celestial_Object:
  # Check for existing objext with thie NGC designation
  with Session(engine) as session:
    statement = select(Celestial_Object).where(Celestial_Object.ngc_designation == newObject.ngc_designation)
    existingCelObject = session.exec(statement).first()

    # If an object with this NGC designation exist raise the error
    if existingCelObject:
      raise HTTPException(status_code = 422, detail = 'An object with this NGC Designation already exists')

  # Conflicting object not found, save the new one to the DB
  newCelestialObject = Celestial_Object(name = newObject.name,
                                        ngc_designation = newObject.ngc_designation,
                                        type = newObject.type,
                                        right_ascension = newObject.right_ascension,
                                        declination = newObject.declination,
                                        apparent_magnitude = newObject.apparent_magnitude,
                                        constellation = newObject.constellation)
  
  # Save the new celestial object to the database
  session.add(newCelestialObject)
  session.commit()

  # Fetch the new object to provide in the response (we can reuse the statement from earlier)
  celObject = session.exec(statement).first()

  # We should only hit the happy path here or SQLModel would have raised an error
  # But we will make the check to keep the types happy
  if celObject:
    return celObject
  else:
    raise HTTPException(status_code = 404, detail = 'Celestial object not found')


# Endpoint for updating celestial objects
@app.put('/objects/{id}',
         tags = ['Celestial Objects'],
         name = 'Update Existing Celestial Object',
         description = 'Updates the Celestial Object record in the database with the matching ID. If an object with this ID does not exist it will return a 404 error.')
def updateObjectRecord(id: int, updatedObjectData: Celestial_Object_Input) -> Celestial_Object:
  with Session(engine) as session:
    statement = select(Celestial_Object).where(Celestial_Object.id == id)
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

# Endpoint for deleting celestial objects
@app.delete('/objects/{id}',
            status_code=204,
            tags = ['Celestial Objects'],
            name = 'Delete a Celestial Object',
            description = 'Deletes a Celestial Object from the database (not the universe) with the matching ID. If an object with this ID does not exist it will return a 404 error.')
def deleteObjectRecord(id: int) -> None:
  with Session(engine) as session:
    # Select the object from the database
    statement = select(Celestial_Object).where(Celestial_Object.id == id)
    celObject = session.exec(statement).first()

    # Check that the object to delete exists
    if not celObject:
      raise HTTPException(status_code = 404, detail = 'Celestial object not found')

    # Delete the associated observations
    deleteObservationsStatement = delete(Observation).where(Observation.celestial_obj_id == id)
    deleteObservationsResult = session.exec(deleteObservationsStatement)
    session.commit()

    # Delete the selected object
    session.delete(celObject)
    session.commit()

    return None
  

# OBSERVATION CRUD ENDPOINTS
# Get all Observations for indicated Celestial Object
@app.get('/observations',
         tags = ['Observations'],
         name = 'Get all Observations for Celestial Object',
         description = 'Get all Observations for the Celestial Object indicated in the query parameter')
def getObservations(celestial_object_id: int) -> list[Observation]:
   with Session(engine) as session:
     statement = select(Observation).join(Celestial_Object, isouter = True).where(Celestial_Object.id == celestial_object_id).order_by(Observation.observation_date)
     observations = session.exec(statement).all()
     return list(observations)

# Get details for one Observation by ID
@app.get('/observations/{id}',tags = ['Observations'],
         name = 'Get details for one Observation',
         description = 'Get details for one Observation by the provided ID')
def getOneObservation(id: int) -> Observation:
  with Session(engine) as session:
    statement = select(Observation).where(Observation.id == id) 
    observationRecord = session.exec(statement).first()
    if observationRecord is None:
      raise HTTPException(status_code=404, detail='Observation not found')
    return observationRecord

# Add Observation record
@app.post('/observations',
         tags = ['Observations'],
         name = 'Add a new observation for Celestial Object',
         description = 'Add a new Observation for the Celestial Object indicated in the POST body')
def addObservation(newObservationData: Observation_Input) -> list[Observation]:
  with Session(engine) as session:
    newObservation = Observation(
      observation_date = newObservationData.observation_date,
      location_name = newObservationData.location_name,
      latitude = newObservationData.latitude,
      longitude = newObservationData.longitude,
      seeing_conditions = newObservationData.seeing_conditions,
      equipment = newObservationData.equipment,
      notes = newObservationData.notes,
      celestial_obj_id = newObservationData.celestial_obj_id
    )

    session.add(newObservation)
    session.commit()

    statement = select(Observation).join(Celestial_Object, isouter = True).where(Celestial_Object.id == newObservationData.celestial_obj_id)
    observations = session.exec(statement).all()
    return list(observations)
    
# Update Observation
@app.put('/observations/{id}',
         tags = ['Observations'],
         name = 'Update an Observation record',
         description = 'Updates the Observation record in the database with the matching ID. If an object with this ID does not exist it will return a 404 error.')
def updateObservation(updatedObservation: Observation_Input, id: int) -> Observation:
  with Session(engine) as session:
    statement = select(Observation).where(Observation.id == id)
    observationRecord = session.exec(statement).first()

    if not observationRecord:
      raise HTTPException(status_code = 404, detail = 'Observation record not found')

    observationRecord.observation_date = updatedObservation.observation_date
    observationRecord.location_name = updatedObservation.location_name
    observationRecord.latitude = updatedObservation.latitude
    observationRecord.longitude = updatedObservation.longitude
    observationRecord.seeing_conditions = updatedObservation.seeing_conditions
    observationRecord.equipment = updatedObservation.equipment
    observationRecord.notes = updatedObservation.notes
    observationRecord.celestial_obj_id = updatedObservation.celestial_obj_id

    session.add(observationRecord)
    session.commit()
    session.refresh(observationRecord)
    return observationRecord

# Delete Observation
@app.delete('/observations/{id}',
            status_code=204,
            tags = ['Observations'],
            name = 'Delete an Observation record',
            description = 'Deletes the Observation record in the database with the matching ID. If an object with this ID does not exist it will return a 404 error.')
def deleteObservation(id: int) -> None:
  with Session(engine) as session:
    # Select the object from the database
    statement = select(Observation).where(Observation.id == id)
    observationRecord = session.exec(statement).first()

    # Check that the object to delete exists
    if not observationRecord:
      raise HTTPException(status_code = 404, detail = 'Opservation record not found')

    # Delete the selected object
    session.delete(observationRecord)
    session.commit()
    return None