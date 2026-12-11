import { useState } from "react";

function WorkoutForm({ initialWorkout, onSave, onCancel }) {
  // Store workout form information
  const [exercise, setExercise] = useState(initialWorkout?.exercise || "");
  const [category, setCategory] = useState(initialWorkout?.category || "Strength");
  const [sets, setSets] = useState(initialWorkout?.sets ?? "");
  const [reps, setReps] = useState(initialWorkout?.reps ?? "");
  const [weight, setWeight] = useState(initialWorkout?.weight ?? "");
  const [duration, setDuration] = useState(initialWorkout?.duration ?? "");
  const [date, setDate] = useState(initialWorkout?.date || "");
  const [notes, setNotes] = useState(initialWorkout?.notes || "");

  // Handle form submission
  function handleSubmit(event) {
    event.preventDefault();

    const workoutData = {
      exercise: exercise.trim(),
      category,
      sets: sets === "" ? null : Number(sets),
      reps: reps === "" ? null : Number(reps),
      weight: weight === "" ? null : Number(weight),
      duration: duration === "" ? null : Number(duration),
      date,
      notes: notes.trim(),
    };

    onSave(workoutData);
  }

  return (
    <div className="workout-form-container">
      <h2>{initialWorkout ? "Edit Workout" : "Add New Workout"}</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="exercise">Exercise Name</label>
          <input
            id="exercise"
            type="text"
            value={exercise}
            onChange={(event) => setExercise(event.target.value)}
            placeholder="Example: Bench Press"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="Strength">Strength</option>
            <option value="Cardio">Cardio</option>
            <option value="Flexibility">Flexibility</option>
            <option value="Sports">Sports</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="sets">Sets</label>
            <input
              id="sets"
              type="number"
              min="1"
              value={sets}
              onChange={(event) => setSets(event.target.value)}
              placeholder="3"
            />
          </div>

          <div className="form-group">
            <label htmlFor="reps">Reps</label>
            <input
              id="reps"
              type="number"
              min="1"
              value={reps}
              onChange={(event) => setReps(event.target.value)}
              placeholder="10"
            />
          </div>

          <div className="form-group">
            <label htmlFor="weight">Weight (lbs)</label>
            <input
              id="weight"
              type="number"
              min="0"
              step="0.5"
              value={weight}
              onChange={(event) => setWeight(event.target.value)}
              placeholder="60"
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="duration">Duration (minutes)</label>
          <input
            id="duration"
            type="number"
            min="1"
            value={duration}
            onChange={(event) => setDuration(event.target.value)}
            placeholder="30"
          />
        </div>

        <div className="form-group">
          <label htmlFor="date">Workout Date</label>
          <input
            id="date"
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="notes">Notes (Optional)</label>
          <textarea
            id="notes"
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder="How did your workout go?"
            rows="3"
          />
        </div>

        <div className="form-buttons">
          <button type="submit">
            {initialWorkout ? "Update Workout" : "Save Workout"}
          </button>

          {onCancel && (
            <button type="button" onClick={onCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default WorkoutForm;
