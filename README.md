# Assignment 1 — Server-Side Programming Fundamentals with Node.js

- **Full Name:** Yerassyl Sagimgaliyev
- **Group:** SE-2533
- **Student ID:** 254852 (last digit: 2)
- **Variant:** Movies (`/api/movies`, filter by `genre`)

## Install and Run

```bash
npm install
npm start
npm run dev
```

## Endpoints

| Method | Path | Example curl |
| :--- | :--- | :--- |
| GET | `/` | `curl -i http://localhost:3000/` |
| GET | `/api/movies` | `curl -i "http://localhost:3000/api/movies?genre=sci-fi"` |
| GET | `/api/movies/:id` | `curl -i http://localhost:3000/api/movies/22222222-2222-4222-8222-222222222201` |
| POST | `/api/movies` | `curl -i -X POST http://localhost:3000/api/movies -H "Content-Type: application/json" -d "{\"title\":\"Dune\",\"genre\":\"sci-fi\",\"year\":2021,\"rating\":8.0}"` |
| PUT | `/api/movies/:id` | `curl -i -X PUT http://localhost:3000/api/movies/22222222-2222-4222-8222-222222222201 -H "Content-Type: application/json" -d "{\"title\":\"Inception\",\"genre\":\"sci-fi\",\"year\":2010,\"rating\":9.0}"` |
| PATCH | `/api/movies/:id` | `curl -i -X PATCH http://localhost:3000/api/movies/22222222-2222-4222-8222-222222222201 -H "Content-Type: application/json" -d "{\"rating\":9.1}"` |
| DELETE | `/api/movies/:id` | `curl -i -X DELETE http://localhost:3000/api/movies/22222222-2222-4222-8222-222222222201` |

## AI Usage Statement

AI tools (Gemini) were used for scaffolding modules, debugging PowerShell/ESM setup, and drafting documentation and test requests; all code was reviewed and tested locally.
````[cite: 2, 4, 6]
