# Exercise Tracker

A web app for logging exercises: add a set, edit it later, or delete it. I built it for a web development course at Oregon State University.

![The exercise list](docs/exercises.png)

It is a MERN app: a React single-page app, a REST API built with Node.js and Express, and a MongoDB database.

## Run it

You need Docker and Node.js 22.12 or later.

Start the database and the API:

```bash
git clone https://github.com/thalija/exercise-tracker.git
cd exercise-tracker
docker compose up -d --wait
cd Rest
cp .env.example .env
npm install
npm start
```

In a second terminal, start the React app from the `exercise-tracker` folder:

```bash
cd React
npm install
npm run dev
```

Open the address that Vite prints, usually http://localhost:5173. The list starts with four sample exercises.

The app has no login, so the API accepts connections only from your own computer.

To delete the database and start again, run `docker compose down -v` in the `exercise-tracker` folder.

## The API

| Request | What it does | Success |
|---|---|---|
| `GET /exercises` | Lists all exercises | 200 |
| `GET /exercises/:id` | Gets one exercise | 200 |
| `POST /exercises` | Adds an exercise | 201 |
| `PUT /exercises/:id` | Replaces an exercise | 200 |
| `DELETE /exercises/:id` | Deletes an exercise | 204 |

An exercise looks like this:

```json
{ "name": "Squat", "reps": 10, "weight": 30, "unit": "lbs", "date": "07-18-24" }
```

`reps` and `weight` are whole numbers above 0, `unit` is `lbs` or `kgs`, and `date` is MM-DD-YY. Invalid data returns 400, and an unknown ID returns 404. `Rest/test-requests.http` has example requests.

## Test it

With the database running:

```bash
cd Rest
npm test
```

The tests use their own database, so your exercises are not touched. GitHub also runs them on every pull request.
