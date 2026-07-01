import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import WorkoutForm from "../components/workout/WorkoutForm";
import WorkoutHistory from "../components/workout/WorkoutHistory";

import {
  addWorkout,
  deleteWorkout,
  getWorkouts,
} from "../services/workoutService";

import "../components/workout/Workout.css";

export default function WorkoutTracker() {
  const userId = localStorage.getItem("userId");

  const [workouts, setWorkouts] = useState([]);

  const loadWorkouts = async () => {
    try {
      const response = await getWorkouts(userId);
      setWorkouts(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadWorkouts();
  }, []);

  const saveWorkout = async (workout) => {
    try {
      await addWorkout({
        ...workout,
        userId: Number(userId),
      });

      loadWorkouts();
    } catch (error) {
      console.error(error);
    }
  };

  const removeWorkout = async (id) => {
    try {
      await deleteWorkout(id);
      loadWorkouts();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="dashboard-container">
      <Sidebar />

      <div className="main-content">
        <Navbar />

        <div className="workout-container">

          <div className="workout-page-header">

            <h1>💪 Workout Tracker</h1>

            <p>
              Track your workouts and monitor your daily fitness progress.
            </p>

          </div>

          <WorkoutForm onAdd={saveWorkout} />

          <WorkoutHistory
            workouts={workouts}
            onDelete={removeWorkout}
          />

        </div>
      </div>
    </div>
  );
}