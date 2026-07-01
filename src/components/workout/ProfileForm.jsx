import { useState } from "react";
import "./ProfileForm.css";

const initialState = {
  age: "",
  height: "",
  weight: "",
  gender: "Male",
  fitnessGoal: "Weight Loss",
  activityLevel: "Moderate",
  experience: "Beginner",
  dietPreference: "Vegetarian",
};

export default function ProfileForm({ onSubmit }) {
  const [formData, setFormData] = useState(initialState);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const submit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="profile-form-card">

      <div className="form-title">

<h2>🏋 Personal Fitness Profile</h2>

<p>
Fill in your details to generate your personalized AI workout and diet plan.
</p>

</div>

      <form onSubmit={submit}>

        <div className="row">

          <div className="col-md-4 mb-3">
            <label>Age</label>

            <input
              type="number"
              className="form-control"
              name="age"
              value={formData.age}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-4 mb-3">
            <label>Height (cm)</label>

            <input
              type="number"
              className="form-control"
              name="height"
              value={formData.height}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-4 mb-3">
            <label>Weight (kg)</label>

            <input
              type="number"
              className="form-control"
              name="weight"
              value={formData.weight}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6 mb-3">
            <label>Gender</label>

            <select
              className="form-control"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
            >
              <option>Male</option>
              <option>Female</option>
            </select>
          </div>

          <div className="col-md-6 mb-3">
            <label>Fitness Goal</label>

            <select
              className="form-control"
              name="fitnessGoal"
              value={formData.fitnessGoal}
              onChange={handleChange}
            >
              <option>Weight Loss</option>
              <option>Muscle Gain</option>
              <option>Maintain Weight</option>
            </select>
          </div>

          <div className="col-md-6 mb-3">
            <label>Activity Level</label>

            <select
              className="form-control"
              name="activityLevel"
              value={formData.activityLevel}
              onChange={handleChange}
            >
              <option>Low</option>
              <option>Moderate</option>
              <option>High</option>
            </select>
          </div>

          <div className="col-md-6 mb-3">
            <label>Experience</label>

            <select
              className="form-control"
              name="experience"
              value={formData.experience}
              onChange={handleChange}
            >
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
          </div>

          <div className="col-md-12 mb-4">
            <label>Diet Preference</label>

            <select
              className="form-control"
              name="dietPreference"
              value={formData.dietPreference}
              onChange={handleChange}
            >
              <option>Vegetarian</option>
              <option>Non Vegetarian</option>
              <option>Vegan</option>
            </select>
          </div>

        </div>
<button className="generate-btn">

🤖 Generate AI Workout Plan

</button>
      </form>
    </div>
  );
}