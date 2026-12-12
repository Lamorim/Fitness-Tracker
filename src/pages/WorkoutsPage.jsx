import { useEffect, useState } from "react";

import {
  collection,
  query,
  where,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

import { db } from "../firebase";

import WorkoutForm from "../components/WorkoutForm";
import WorkoutList from "../components/WorkoutList";

function WorkoutsPage({ user }) {
  // Store workout information
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Track selected workout
  const [selectedWorkout, setSelectedWorkout] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // Load workouts belonging to the logged-in user
  
useEffect(() => {
  if (!user?.uid) {
    return;
  }

  const workoutsQuery = query(
    collection(db, "workouts"),
    where("userId", "==", user.uid)
  );

  const unsubscribe = onSnapshot(
    workoutsQuery,
    (snapshot) => {
      const workoutData = snapshot.docs.map((document) => ({
        id: document.id,
        ...document.data(),
      }));

      // Sort workouts by date (newest first)
      workoutData.sort((a, b) =>
        (b.date || "").localeCompare(a.date || "")
      );

      setWorkouts(workoutData);
      setLoading(false);
    },
    (error) => {
      console.error("Error loading workouts:", error);
      setError("Unable to load workouts.");
      setLoading(false);
    }
  );

  return () => unsubscribe();
}, [user?.uid]);

  // Open form to add a workout
  const handleAddWorkout = () => {
    setSelectedWorkout(null);
    setShowForm(true);
    setError("");
  };

  // Save a new workout or update an existing one
  const handleSaveWorkout = async (workoutData) => {
    try {
      setError("");

      if (selectedWorkout) {
        // Update existing workout
        const workoutRef = doc(
          db,
          "workouts",
          selectedWorkout.id
        );

        await updateDoc(workoutRef, workoutData);
      } else {
        // Create new workout
        await addDoc(collection(db, "workouts"), {
          ...workoutData,
          userId: user.uid,
          createdAt: new Date(),
        });
      }

      setSelectedWorkout(null);
      setShowForm(false);
    } catch (error) {
      console.error("Error saving workout:", error);
      setError("Unable to save workout. Please try again.");
    }
  };

  // Select workout to edit
  const handleEditWorkout = (workout) => {
    setSelectedWorkout(workout);
    setShowForm(true);
    setError("");
  };

  // Delete a workout
  const handleDeleteWorkout = async (workoutId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this workout?"
    );

    if (!confirmed) return;

    try {
      setError("");

      await deleteDoc(doc(db, "workouts", workoutId));
    } catch (error) {
      console.error("Error deleting workout:", error);
      setError("Unable to delete workout. Please try again.");
    }
  };

  // Cancel adding or editing
  const handleCancel = () => {
    setSelectedWorkout(null);
    setShowForm(false);
    setError("");
  };

  if (loading) {
    return <p>Loading workouts...</p>;
  }

  return (
    <div className="workouts-page">
      <div className="page-header">
        <div>
          <h1>My Workouts</h1>
          <p>Track your exercises and monitor your progress.</p>
        </div>

        {!showForm && (
          <button onClick={handleAddWorkout}>
            + Add Workout
          </button>
        )}
      </div>

      {error && (
        <p className="error-message">{error}</p>
      )}

      {showForm && (
        <WorkoutForm
          key={selectedWorkout?.id || "new"}
          initialWorkout={selectedWorkout}
          onSave={handleSaveWorkout}
          onCancel={handleCancel}
        />
      )}

      {!showForm && (
        <WorkoutList
          workouts={workouts}
          onEdit={handleEditWorkout}
          onDelete={handleDeleteWorkout}
        />
      )}
    </div>
  );
}

export default WorkoutsPage;
