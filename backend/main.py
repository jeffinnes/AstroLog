from fastapi import FastAPI

app = FastAPI()

@app.get('/')
def getRoot():
  return {'message': 'I am here...'}

@app.get('/hello-world')
def getHelloWorld():
  return {'message':'Hello World'}