import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ExerciseCollection from '../components/ExerciseCollection';

function HomePage() {
    const [exercises, setExercises] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        const loadExercises = async () => {
            const response = await fetch('/exercises');
            if (!response.ok) {
                throw new Error(`The API returned ${response.status}`);
            }
            setExercises(await response.json());
        };
        loadExercises().catch(() => setError('Could not load your exercises. Check that the API is running.'));
    }, []);

    const onDelete = async ({ _id, name }) => {
        const response = await fetch(`/exercises/${_id}`, { method: 'DELETE' }).catch(() => null);
        if (response?.status === 204) {
            setExercises(current => current.filter(exercise => exercise._id !== _id));
            setError('');
        } else {
            setError(`Could not delete ${name}. Please try again.`);
        }
    };

    return (
        <>
            {error && <p className="error" role="alert">{error}</p>}
            <Link className="button" to="/add-exercise">Add exercise</Link>
            {exercises?.length > 0 && <ExerciseCollection exercises={exercises} onDelete={onDelete} />}
            {exercises?.length === 0 && <p>No exercises yet. Add your first one.</p>}
        </>
    );
}

export default HomePage;
