REST APIs allow applications to communicate with each other
using standard HTTP methods.

## What is REST?

REST stands for Representational State Transfer.

It is an architectural style for designing networked applications.

## HTTP Methods

| Method | Purpose |
|--------|---------|
| GET | Retrieve data |
| POST | Create data |
| PUT | Replace data |
| PATCH | Partially update data |
| DELETE | Delete data |

## Example using FastAPI

```python
from fastapi import FastAPI

app = FastAPI()

@app.get("/projects")
def get_projects():
    return {"projects": ["Jugnu", "REIE"]}
```

## Conclusion

Understanding REST APIs is fundamental to building
modern software systems.