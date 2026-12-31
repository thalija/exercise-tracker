import 'dotenv/config';
import express from 'express';
import asyncHandler from 'express-async-handler';
import * as exercises from './exercise_model.mjs';
import { validateExercise } from './validate_exercise.mjs';

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

const INVALID_REQUEST = { "Error": "Invalid request" };
const NOT_FOUND = { "Error": "Not found" };

// An ID in the wrong format cannot match any exercise.
app.param('id', (req, res, next, id) => {
    if (!/^[0-9a-f]{24}$/i.test(id)) {
        return res.status(404).send(NOT_FOUND);
    }
    next();
});

app.post('/exercises', asyncHandler(async (req, res) => {
    const exercise = validateExercise(req.body);
    if (exercise === null) {
        return res.status(400).send(INVALID_REQUEST);
    }
    res.status(201).send(await exercises.createExercise(exercise));
}));

app.get('/exercises', asyncHandler(async (req, res) => {
    res.status(200).send(await exercises.getAllExercises());
}));

app.get('/exercises/:id', asyncHandler(async (req, res) => {
    const result = await exercises.findExerciseById(req.params.id);
    if (result === null) {
        return res.status(404).send(NOT_FOUND);
    }
    res.status(200).send(result);
}));

app.put('/exercises/:id', asyncHandler(async (req, res) => {
    const exercise = validateExercise(req.body);
    if (exercise === null) {
        return res.status(400).send(INVALID_REQUEST);
    }
    const result = await exercises.editExerciseById(req.params.id, exercise);
    if (result === null) {
        return res.status(404).send(NOT_FOUND);
    }
    res.status(200).send(result);
}));

app.delete('/exercises/:id', asyncHandler(async (req, res) => {
    const deletedCount = await exercises.deleteExerciseById(req.params.id);
    if (deletedCount === 0) {
        return res.status(404).send(NOT_FOUND);
    }
    res.status(204).send();
}));

// Express needs all four parameters to treat this as an error handler.
app.use((err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }
    if (err.status >= 400 && err.status < 500) {
        return res.status(err.status).send(INVALID_REQUEST);
    }
    console.error(err);
    res.status(500).send({ "Error": "Something went wrong" });
});

await exercises.connect();

// The API has no login, so it accepts connections only from this computer.
app.listen(PORT, '127.0.0.1', () => {
    console.log(`Server listening on port ${PORT}...`);
});
