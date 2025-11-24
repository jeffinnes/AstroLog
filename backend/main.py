from fastapi import FastAPI

app = FastAPI(
  title='Astro Log API',
  description='The Astro Log API facilitates data handling between the database and the Frontend.',
  version='1.0.0'
)

@app.get('/', tags=['root'], name='Root')
def getRoot():
  return {'message': 'I am here...'}

@app.get('/hello-world', tags=['test'], name='Hello World', description='Get a "Hello World" response.')
def getHelloWorld():
  return {'message':'Hello World'}