import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import StreakCard from "../components/streak/StreakCard";

import { getWorkoutStreak } from "../services/streakService";

import "../components/streak/Streak.css";

export default function Streak() {

  const userId = localStorage.getItem("userId");

  const [streak, setStreak] = useState(null);

  useEffect(() => {
    loadStreak();
  }, []);

  async function loadStreak() {

    try {

      const response = await getWorkoutStreak(userId);

      setStreak(response.data);

    } catch (error) {

      console.log(error);

    }

  }

  if (!streak) {

    return (
      <div className="text-center mt-5">
        Loading Workout Streak...
      </div>
    );

  }

  return (

    <div className="dashboard-container">

      <Sidebar />

      <div className="main-content">

        <Navbar />

        <div className="streak-page">

          <h1 className="streak-title">
            🔥 Workout Streak
          </h1>

          <StreakCard streak={streak} />

        </div>

      </div>

    </div>

  );

}