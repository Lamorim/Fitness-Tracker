
import { useEffect, useState } from "react";

import {
  collection,
  query,
  where,
  onSnapshot,
} from "firebase/firestore";

import { db } from "../firebase";

function DashboardPage({ user }) {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load the user's workouts from Firestore
useEffect(() => {
  if (!user?.uid) return;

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

        workoutData.sort((a, b) =>
          (b.date || "").localeCompare(a.date || "")
        );

        setWorkouts(workoutData);
        setLoading(false);
      },
      (error) => {
        console.error("Error loading dashboard:", error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user?.uid]);

  // Calculate dashboard statistics
  const totalWorkouts = workouts.length;

  const totalDuration = workouts.reduce(
    (total, workout) => total + (Number(workout.duration) || 0),
    0
  );

  const strengthWorkouts = workouts.filter(
    (workout) => workout.category === "Strength"
  ).length;

  // Get the latest five workouts
  const recentWorkouts = workouts.slice(0, 5);

  // Convert total minutes into hours and minutes
  const totalHours = Math.floor(totalDuration / 60);
  const remainingMinutes = totalDuration % 60;

  if (loading) {
    return <p>Loading dashboard...</p>;
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-heading">
        <h1>Welcome Back!</h1>
        <p>Here's an overview of your fitness activity.</p>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>Total Workouts</h3>
          <p>{totalWorkouts}</p>
        </div>

        <div className="stat-card">
          <h3>Total Duration</h3>
          <p>
            {totalHours > 0 && `${totalHours} hr `}
            {remainingMinutes > 0 && `${remainingMinutes} min`}
            {totalDuration === 0 && "0 min"}
          </p>
        </div>

        <div className="stat-card">
          <h3>Strength Workouts</h3>
          <p>{strengthWorkouts}</p>
        </div>
      </div>

      <div className="recent-workouts">
        <h2>Recent Workouts</h2>

        {recentWorkouts.length === 0 ? (
          <p>You haven't added any workouts yet.</p>
        ) : (
          recentWorkouts.map((workout) => (
            <div className="recent-workout-item" key={workout.id}>
              <div>
                <h3>{workout.exercise}</h3>
                <p>{workout.category}</p>
              </div>

              <div>
                <p>{workout.date}</p>

                {workout.duration != null && (
                  <p>
                    {Math.floor(Number(workout.duration) / 60) > 0 &&
                      `${Math.floor(Number(workout.duration) / 60)} hr `}
                    {Number(workout.duration) % 60 > 0 &&
                      `${Number(workout.duration) % 60} min`}
                    {Number(workout.duration) === 0 && "0 min"}
                  </p>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default DashboardPage;
