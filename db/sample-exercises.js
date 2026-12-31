// MongoDB runs this once, when Docker creates the database.
db.getSiblingDB('exercises').exercises.insertMany([
  { name: 'Squat', reps: 10, weight: 135, unit: 'lbs', date: '12-28-26' },
  { name: 'Bench press', reps: 8, weight: 60, unit: 'kgs', date: '12-29-26' },
  { name: 'Overhead press', reps: 6, weight: 75, unit: 'lbs', date: '12-30-26' },
  { name: 'Deadlift', reps: 5, weight: 185, unit: 'lbs', date: '12-31-26' }
]);
