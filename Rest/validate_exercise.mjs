/**
 * Dates are stored as MM-DD-YY. Years are 2000 to 2099.
 */
function isDateValid(date) {
    const match = /^(\d\d)-(\d\d)-(\d\d)$/.exec(date);
    if (!match) {
        return false;
    }
    const [month, day, year] = match.slice(1).map(Number);
    // Date rolls an impossible day into the next month, so compare the parts.
    const parsed = new Date(Date.UTC(2000 + year, month - 1, day));
    return parsed.getUTCMonth() === month - 1 && parsed.getUTCDate() === day;
}

function isPositiveInteger(value) {
    return Number.isInteger(value) && value > 0;
}

/**
 * Returns the exercise with only its known fields, or null if anything is invalid.
 */
function validateExercise(body) {
    const { name, reps, weight, unit, date } = body ?? {};
    const isValid =
        typeof name === 'string' && name.trim() !== '' &&
        isPositiveInteger(reps) &&
        isPositiveInteger(weight) &&
        (unit === 'kgs' || unit === 'lbs') &&
        typeof date === 'string' && isDateValid(date);

    return isValid ? { name: name.trim(), reps, weight, unit, date } : null;
}

export { validateExercise };
