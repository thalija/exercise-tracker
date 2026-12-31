import mongoose from 'mongoose';

const exerciseSchema = new mongoose.Schema({
    name: { type: String, required: true },
    reps: { type: Number, required: true },
    weight: { type: Number, required: true },
    unit: { type: String, required: true },
    date: { type: String, required: true }
}, { collection: 'exercises' });

const Exercise = mongoose.model('Exercise', exerciseSchema);

/**
 * This function connects to the MongoDB server.
 */
async function connect() {
    const url = process.env.MONGODB_CONNECT_STRING;
    if (!url) {
        throw new Error('MONGODB_CONNECT_STRING is missing. Copy .env.example to .env.');
    }
    await mongoose.connect(url, { serverSelectionTimeoutMS: 5000 });
    console.log('Successfully connected to MongoDB using Mongoose!');
}

async function createExercise(exercise) {
    return Exercise.create(exercise);
}

async function getAllExercises() {
    return Exercise.find();
}

async function findExerciseById(id) {
    return Exercise.findById(id);
}

/** Returns the updated exercise, or null if there is none with this ID. */
async function editExerciseById(id, exercise) {
    return Exercise.findByIdAndUpdate(id, exercise, { returnDocument: 'after' });
}

/** Returns how many exercises were deleted: 0 or 1. */
async function deleteExerciseById(id) {
    const result = await Exercise.deleteOne({ _id: id });
    return result.deletedCount;
}

export { connect, createExercise, getAllExercises, findExerciseById, editExerciseById, deleteExerciseById };
