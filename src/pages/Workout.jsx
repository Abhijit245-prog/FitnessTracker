import { useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import ProfileForm from "../components/workout/ProfileForm";
import WorkoutPlan from "../components/workout/WorkoutPlan";
import DietPlan from "../components/workout/DietPlan";
import WorkoutHistory from "../components/workout/WorkoutHistory";
import ChatBox from "../components/workout/ChatBox";

import { generatePlan } from "../services/aiService";
import "../components/workout/Workout.css";

export default function Workout() {

  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleGeneratePlan(profileData) {

    try {

      setLoading(true);

      const userId = localStorage.getItem("userId");

      const response = await generatePlan(userId);

      setPlan(response.data);

    } catch (error) {

      console.error(error);

      alert("Unable to generate workout plan.");

    } finally {

      setLoading(false);

    }

  }

  return (

    <div className="dashboard-container">

      <Sidebar />

      <div className="main-content">

        <Navbar />

        <div className="workout-container">

          <div className="workout-header">

            <h1>🏋 AI Workout Planner</h1>

            <p>

              Generate your personalized workout and nutrition plan powered by AI.

            </p>

          </div>

          <ProfileForm onSubmit={handleGeneratePlan} />

          {loading && (

            <div className="loading-card">

              <div
                className="spinner-border text-primary mb-3"
                role="status"
              >
              </div>

              <h4>

                Generating Your AI Fitness Plan...

              </h4>

              <p>

                Please wait while our AI creates your personalized workout.

              </p>

            </div>

          )}

          {plan && (

            <>

              <WorkoutPlan plan={plan} />

              <DietPlan plan={plan} />

              <WorkoutHistory />

              <ChatBox
                userId={localStorage.getItem("userId")}
                history={[]}
              />

            </>

          )}

        </div>

      </div>

    </div>

  );

}