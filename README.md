# AstroLog

AstroLog is a simple celestial object observation logger.

## Expected Versions

_Your installed versions may be compatible, however AstroLog was built on these versions._

- Python 3.14
- Node 22.x
- PostgreSQL 18

## Initial Setup

### Create and Activate Python Virtual Environment

Create virtual environment:

`python -m venv .venv`

Activate on MacOS/Unix:

`source .venv/bin/activate`

Activate on Windows:

`.venv\Scripts\activate`

### Environment Variables

#### Backend

1. Create a `.env` file in `/backend`
2. Add a `db_url` variable and set it equal to your PostgreSQL connection string

### Frontend

1. Create a `.env` file in `/frontend`
2. Add a `api_url` variable and set it equal to `http://localhost:8000`. Adjust as needed to match the domain & port you are running the backend under.

## Start the Backend

From the root of the project, run:

```bash
cd backend
fastapi dev main.py
```

> Pro Tip!
>
> Once the back end is running you can view the auto generated docs at:
> http://localhost:8000/docs
>
> If you prefer to use Bruno or Postman, you can import the collection from:
> http://localhost:8000/openapi.json
