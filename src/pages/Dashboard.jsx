import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import StatsCard from "../components/dashboard/StatsCard";

import { getDashboard } from "../services/dashboardService";

import "./Dashboard.css";

export default function Dashboard() {

  const userId = localStorage.getItem("userId");

  const [dashboard, setDashboard] = useState(null);

  useEffect(() => {
    loadDashboard();
  }, []);

  async function loadDashboard() {

    try {

      const response = await getDashboard(userId);

      console.log(response.data);

      setDashboard(response.data);

    } catch (error) {

      console.error(error);

    }

  }

  if (!dashboard) {

    return (
      <div className="text-center mt-5">
        Loading Dashboard...
      </div>
    );

  }

  return (

    <div className="dashboard-container">

      <Sidebar />

      <div className="main-content">

        <Navbar />

        <div className="cards">

          <StatsCard
            title="Calories Burned"
            value={`${dashboard.totalCalories} kcal`}
            color="#ef4444"
          />

          <StatsCard
            title="Workouts"
            value={dashboard.totalWorkouts}
            color="#3b82f6"
          />

          <StatsCard
            title="Goals"
            value={`${dashboard.completedGoals}/${dashboard.totalGoals}`}
            color="#22c55e"
          />

          <StatsCard
            title="BMI"
            value={dashboard.currentBMI}
            color="#f59e0b"
          />

          <StatsCard
            title="Workout Streak"
            value={`${dashboard.currentStreak} 🔥`}
            color="#ff6b35"
          />

          <StatsCard
            title="Average Sleep"
            value={`${dashboard.averageSleep ?? 0} hrs`}
            color="#8b5cf6"
          />

        </div>

        <div className="content">

          <div className="box">

            <h2>Your Profile</h2>

            <p>
              Height:
              <strong> {dashboard.height} cm</strong>
            </p>

            <p>
              Weight:
              <strong> {dashboard.weight} kg</strong>
            </p>

            <p>
              BMI:
              <strong> {dashboard.currentBMI}</strong>
            </p>

            <p>
              😴 Average Sleep:
              <strong> {dashboard.averageSleep ?? 0} hrs</strong>
            </p>

          </div>

          <div className="box">

            <h2>Progress Summary</h2>

            <p>
              🔥 Calories Burned:
              <strong> {dashboard.totalCalories}</strong>
            </p>

            <p>
              🏋 Workouts:
              <strong> {dashboard.totalWorkouts}</strong>
            </p>

            <p>
              🎯 Goals Completed:
              <strong>
                {" "}
                {dashboard.completedGoals} / {dashboard.totalGoals}
              </strong>
            </p>

            <p>
              😴 Average Sleep:
              <strong> {dashboard.averageSleep ?? 0} hrs</strong>
            </p>

          </div>

          <div className="box">

            <h2>🔥 Workout Streak</h2>

            <p>
              Current Streak:
              <strong> {dashboard.currentStreak} Days</strong>
            </p>

            <p>
              Longest Streak:
              <strong> {dashboard.longestStreak} Days</strong>
            </p>

            <p>
              Keep working out consistently to beat your longest streak!
            </p>

          </div>

        </div>

      </div>

    </div>

  );

}