import {  useEffect, useState } from "react";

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
 // Store Information on workout 
    const [workouts, setWorkouts] = useState([]); 

    const [loading, setLoading] = useState(null);
    const [error, setError] = useState(false); 

 // Track the selected workout
    const [selectedWorkout, setSelectedWorkout] = useState(null);
    const [showForm, setShowForm] = useState(false);

// Load workouts from user that logged in

useEffect (() => {
    if (!user?.uid) {
      return;
    }

    const workoutsQuery = query(
        collection(db, "workouts"),
        where("userid", "==", user.uid)
    );
 const unsubscribe = onSnapshot(
      workoutsQuery,
      (snapshot) => {
        const workoutData = snapshot.docs.map((document) => ({
          id: document.id,
          ...document.data(),
        }));

// show workouts by date


// #region agent log
fetch('http://127.0.0.1:7819/ingest/033cae60-e515-4319-8335-31f24c3677e8',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'6922db'},body:JSON.stringify({sessionId:'6922db',location:'WorkoutsPage.jsx:sort',message:'about to sort workouts',data:{count:workoutData.length,hasLocalCompare:typeof "".localCompare,hasLocaleCompare:typeof "".localeCompare},hypothesisId:'B',timestamp:Date.now()})}).catch(()=>{});
// #endregion
workoutData.sort((a, b) => 
(b.date || "").localCompare(a.date || "") 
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

  // Open the form to add a workout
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
        // Update an existing workout
        const workoutRef = doc(db, "workouts", selectedWorkout.id);

        await updateDoc(workoutRef, workoutData);
      } else {
        // Create a new workout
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

  // Select a workout to edit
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

    if (!confirmed) {
      return;
    }

    try {
      setError("");

      await deleteDoc(doc(db, "workouts", workoutId));
    } catch (error) {
      console.error("Error deleting workout:", error);
      setError("Unable to delete workout.");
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