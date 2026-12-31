import Exercise from './Exercise';

function ExerciseCollection({ exercises, onDelete }) {
    return (
        <table>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Reps</th>
                    <th>Weight</th>
                    <th>Date</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {exercises.map(exercise => <Exercise exercise={exercise} onDelete={onDelete} key={exercise._id} />)}
            </tbody>
        </table>
    );
}

export default ExerciseCollection;
