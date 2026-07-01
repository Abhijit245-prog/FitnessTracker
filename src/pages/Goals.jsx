import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import GoalForm from "../components/goals/GoalForm";
import GoalList from "../components/goals/GoalList";

import {
  getGoals,
  addGoal,
  completeGoal,
  deleteGoal,
} from "../services/goalService";

import "./Goals.css";

export default function Goals() {
  const userId = localStorage.getItem("userId");

  const [goals, setGoals] = useState([]);

  useEffect(() => {
    loadGoals();
  }, []);

  const loadGoals = async () => {
    try {
      const response = await getGoals(userId);
      setGoals(response.data);
    } catch (error) {
      console.error("Error loading goals", error);
    }
  };

  const handleAddGoal = async (goal) => {
    try {
      const goalData = {
        ...goal,
        userId: Number(userId),
      };

      await addGoal(goalData);

      loadGoals();

    } catch (error) {
      console.error(error);
      alert("Failed to add goal");
    }
  };

  const handleComplete = async (goalId) => {
    try {
      await completeGoal(goalId);
      loadGoals();
    } catch (error) {
      console.error(error);
      alert("Failed to complete goal");
    }
  };

  const handleDelete = async (goalId) => {
    try {
      await deleteGoal(goalId);
      loadGoals();
    } catch (error) {
      console.error(error);
      alert("Failed to delete goal");
    }
  };

  return (
    <div className="dashboard-container">

      <Sidebar />

      <div className="main-content">

        <Navbar />

        <div className="goals-container">

          <div className="goals-header">

            <h2>🎯 Fitness Goals</h2>

            <p>
              Stay focused and complete every milestone in your fitness journey.
            </p>

          </div>

          <GoalForm onAdd={handleAddGoal} />

          <GoalList
            goals={goals}
            onComplete={handleComplete}
            onDelete={handleDelete}
          />

        </div>

      </div>

    </div>
  );
}