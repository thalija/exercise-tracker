import { MdDelete, MdEdit } from 'react-icons/md';
import { Link } from 'react-router-dom';

function Exercise({ exercise, onDelete }) {
    return (
        <tr>
            <td>{exercise.name}</td>
            <td>{exercise.reps}</td>
            <td>{exercise.weight} {exercise.unit}</td>
            <td>{exercise.date}</td>
            <td>
                <Link className="icon" to={`/edit-exercise/${exercise._id}`} aria-label={`Edit ${exercise.name}`}><MdEdit /></Link>
                <button className="icon delete" onClick={() => onDelete(exercise)} aria-label={`Delete ${exercise.name}`}><MdDelete /></button>
            </td>
        </tr>
    );
}

export default Exercise;
