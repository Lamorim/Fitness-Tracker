function WorkoutItem({ workout, onEdit, onDelete }) {
  return (
    <div className="workout-item">
      
      <div className="workout-details">
        <h3>{workout.exercise}</h3>

        <span className="workout-category">
          {workout.category}
        </span>

        <p>
          <strong>Date:</strong> {workout.date}
        </p>

        {workout.sets !== null && workout.sets !== undefined && (
          <p>
            <strong>Sets:</strong> {workout.sets}
          </p>
        )}

        {workout.reps !== null && workout.reps !== undefined && (
          <p>
            <strong>Reps:</strong> {workout.reps}
          </p>
        )}

        {workout.weight !== null && workout.weight !== undefined && (
          <p>
            <strong>Weight:</strong> {workout.weight} kg
          </p>
        )}

        {workout.duration !== null && workout.duration !== undefined && (
          <p>
            <strong>Duration:</strong> {workout.duration} minutes
          </p>
        )}

        {workout.notes && (
          <p>
            <strong>Notes:</strong> {workout.notes}
          </p>
        )}
      </div>

      <div className="workout-actions">
        <button
          type="button"
          onClick={() => onEdit(workout)}
        >
          Edit
        </button>

        <button
          type="button"
          onClick={() => onDelete(workout.id)}
        >
          Delete
        </button>
      </div>

    </div>
  );
}

export default WorkoutItem;
