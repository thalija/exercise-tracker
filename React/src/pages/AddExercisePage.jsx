import { useNavigate } from 'react-router-dom';
import ExerciseForm from '../components/ExerciseForm';

function AddExercisePage() {
    const navigate = useNavigate();

    const addExercise = async exercise => {
        const response = await fetch('/exercises', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify(exercise)
        });
        if (response.status !== 201) {
            return false;
        }
        navigate('/');
        return true;
    };

    return (
        <>
            <h2>Add exercise</h2>
            <ExerciseForm onSave={addExercise} />
        </>
    );
}

export default AddExercisePage;
