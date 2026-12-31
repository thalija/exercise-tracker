import { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ExerciseForm from '../components/ExerciseForm';

function EditExercisePage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [exercise, setExercise] = useState(null);
    const [failed, setFailed] = useState(false);

    // Load by ID, so the page also works after a refresh or from a bookmark.
    useEffect(() => {
        const loadExercise = async () => {
            const response = await fetch(`/exercises/${id}`);
            if (!response.ok) {
                throw new Error(`The API returned ${response.status}`);
            }
            setExercise(await response.json());
        };
        loadExercise().catch(() => setFailed(true));
    }, [id]);

    const editExercise = async changes => {
        const response = await fetch(`/exercises/${id}`, {
            method: 'PUT',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify(changes)
        });
        if (response.status !== 200) {
            return false;
        }
        navigate('/');
        return true;
    };

    if (failed) {
        return <p className="error" role="alert">This exercise could not be loaded. <Link to="/">Back to the list</Link></p>;
    }

    return (
        <>
            <h2>Edit exercise</h2>
            {exercise && <ExerciseForm exercise={exercise} onSave={editExercise} />}
        </>
    );
}

export default EditExercisePage;
