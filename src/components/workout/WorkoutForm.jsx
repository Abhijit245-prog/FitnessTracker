import { useState } from "react";
import "./Workout.css";

export default function WorkoutForm({ onAdd }) {
  const [workout, setWorkout] = useState({
    workoutName: "",
    duration: "",
    caloriesBurned: "",
    workoutDate: "",
    notes: "",
  });

  const handleChange = (e) => {
    setWorkout({
      ...workout,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onAdd(workout);

    setWorkout({
      workoutName: "",
      duration: "",
      caloriesBurned: "",
      workoutDate: "",
      notes: "",
    });
  };

  return (
    <div className="workout-form-card">

      <h3 className="form-heading">
        ➕ Add Workout
      </h3>

      <form onSubmit={handleSubmit}>

        <div className="row">

          <div className="col-md-6 mb-3">
            <label>Workout Name</label>

            <input
              type="text"
              className="form-control"
              name="workoutName"
              value={workout.workoutName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6 mb-3">
            <label>Duration (Minutes)</label>

            <input
              type="number"
              className="form-control"
              name="duration"
              value={workout.duration}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6 mb-3">
            <label>Calories Burned</label>

            <input
              type="number"
              className="form-control"
              name="caloriesBurned"
              value={workout.caloriesBurned}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6 mb-3">
            <label>Date</label>

            <input
              type="date"
              className="form-control"
              name="workoutDate"
              value={workout.workoutDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-12 mb-4">
            <label>Notes</label>

            <textarea
              rows="3"
              className="form-control"
              name="notes"
              value={workout.notes}
              onChange={handleChange}
            />
          </div>

        </div>

        <button type="submit" className="save-btn">
          💾 Save Workout
        </button>

      </form>

    </div>
  );
}