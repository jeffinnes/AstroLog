import os
from dotenv import load_dotenv
from contextlib import asynccontextmanager
from fastapi import FastAPI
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

@app.get('/hello-world', tags=['test'], name='Hello World', description='Get a "Hello World" response.')
def getHelloWorld():
  return {'message':'Hello World'}

@app.get('/objects', tags=['Celestial Objects'], name='Get Celestial Objects', description='Returns a list of all Celestial Objects in the database. (Not an exaustive list of all known objects)')
def getAllObjects():
  with Session(engine) as session:
    statement = select(Celestial_Object)
    results = session.exec(statement).all()
    return results
  
@app.get('/objects/{object_id}', tags=['Celestial Objects'], name='Get Celestial Object by ID', description='Returns a Celestial Object from the database if one exists with matching ID')
def getOneObject(object_id):
  with Session(engine) as session:
    statement = select(Celestial_Object).where(Celestial_Object.id == object_id)
    results = session.exec(statement).all()
    return results
