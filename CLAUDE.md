# Exercise tracker

A course project: add, edit and delete exercises.
`Rest/` is an Express and Mongoose API. `React/` is a Vite app that sends `/exercises` to the API on port 3000.

## Commands

- Database: `docker compose up -d --wait` in this folder. It loads `db/sample-exercises.js` the first time.
- After changing the sample data: `docker compose down -v`, then start the database again
- API, in `Rest/`: `cp .env.example .env`, `npm install`, then `npm start`
- App, in `React/`: `npm install`, then `npm run dev`
- API tests, in `Rest/`: `npm test`. They need the database running and use a separate one, `exercises_test`.
- Checks, in `React/`: `npm run lint` and `npm run build`
- API examples: `Rest/test-requests.http`

## API contract

- An exercise has `name` (text), `reps` and `weight` (whole numbers above 0), `unit` (`kgs` or `lbs`) and `date` (`MM-DD-YY`).
- Success: POST 201, GET and PUT 200, DELETE 204
- Invalid body: 400 with `{"Error": "Invalid request"}`
- Unknown ID: 404 with `{"Error": "Not found"}`

## Code

- ES modules. Database code stays in `exercise_model.mjs` and routes stay in `exercise_controller.mjs`.
- Validate on the server in `validate_exercise.mjs`, even when the form already checks.
- Adding and editing share `components/ExerciseForm.jsx`.
- Ask before adding a package.

## Workflow

- The code branch is `master`. Never commit or push to it. `main` is an old README-only branch.
- Use a `feature/`, `fix/` or `docs/` branch and one small pull request per change.

## Security

This repository is public. Never commit `.env` or a real connection string. Use a local MongoDB.
