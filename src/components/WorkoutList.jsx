import WorkoutItem from "./WorkoutItem";

function WorkoutList({ workouts, onEdit, onDelete }) {
  // Display a message when there are no workouts
  if (workouts.length === 0) {
    return (
      <div className="empty-workouts">
        <h3>No Workouts Yet</h3>
        <p>
          Add your first workout here to start tracking your progress.
        </p>
      </div>
    );
  }

  // Display all saved workouts
  return (
    <div className="workout-list">
      <h2>Your Workout History</h2>

      {workouts.map((workout) => (
        <WorkoutItem
          key={workout.id}
          workout={workout}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default WorkoutList;
