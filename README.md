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

## Start the Backend

From the root of the project, run:

```bash
cd backend
fastapi dev main.py
```
