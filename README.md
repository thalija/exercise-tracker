# Exercise Tracker

The MERN stack used to write a Single Page Application (SPA). React used for the frontend UI app and a REST API using Node and Express for the backend web service. MongoDB used for persistence.

## Run it

You need Docker and Node.js 22 or later.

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

Open the address that Vite prints, usually http://localhost:5173.
