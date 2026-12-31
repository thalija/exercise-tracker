import { useState } from 'react';
import { Link } from 'react-router-dom';

const EMPTY_EXERCISE = { name: '', reps: '', weight: '', unit: 'lbs', date: '' };

// The API stores dates as MM-DD-YY. The browser's date picker uses YYYY-MM-DD.
function toPickerDate(date) {
    const [month, day, year] = date.split('-');
    return date && `20${year}-${month}-${day}`;
}

function toApiDate(date) {
    const [year, month, day] = date.split('-');
    return `${month}-${day}-${year.slice(2)}`;
}

/**
 * The form for adding and editing. onSave gets the exercise and returns true if it was saved.
 */
function ExerciseForm({ exercise = EMPTY_EXERCISE, onSave }) {
    const [values, setValues] = useState({ ...exercise, date: toPickerDate(exercise.date) });
    const [failed, setFailed] = useState(false);

    const onChange = e => setValues({ ...values, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        const saved = await onSave({
            name: values.name,
            reps: Number(values.reps),
            weight: Number(values.weight),
            unit: values.unit,
            date: toApiDate(values.date)
        }).catch(() => false);
        setFailed(!saved);
    };

    return (
        <form onSubmit={onSubmit}>
            {failed && <p className="error" role="alert">The exercise was not saved. Check the fields and try again.</p>}

            <label>Name
                <input type="text" name="name" value={values.name} onChange={onChange} pattern=".*\S.*" title="Enter a name" required />
            </label>
            <label>Reps
                <input type="number" name="reps" value={values.reps} onChange={onChange} min="1" step="1" required />
            </label>
            <label>Weight
                <input type="number" name="weight" value={values.weight} onChange={onChange} min="1" step="1" required />
            </label>
            <label>Unit
                <select name="unit" value={values.unit} onChange={onChange}>
                    <option value="lbs">lbs</option>
                    <option value="kgs">kgs</option>
                </select>
            </label>
            <label>Date
                <input type="date" name="date" value={values.date} onChange={onChange} min="2000-01-01" max="2099-12-31" required />
            </label>

            <div className="actions">
                <button type="submit">Save</button>
                <Link to="/">Cancel</Link>
            </div>
        </form>
    );
}

export default ExerciseForm;
