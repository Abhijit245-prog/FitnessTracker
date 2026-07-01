import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addWorkout } from "../services/workoutService";

function AddWorkout() {
  const navigate = useNavigate();

  const [workout, setWorkout] = useState({
    workoutName: "",
    category: "",
    duration: "",
    caloriesBurned: "",
  });

  const handleChange = (e) => {
    setWorkout({
      ...workout,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addWorkout(workout);
      alert("Workout Added Successfully!");
      navigate("/workouts");
    } catch (err) {
      console.error(err);
      alert("Failed to add workout");
    }
  };

  return (
    <div style={{ padding: 30 }}>
      <h1>Add Workout</h1>

      <form onSubmit={handleSubmit}>
        <input
          name="workoutName"
          placeholder="Workout Name"
          onChange={handleChange}
        />

        <br /><br />

        <input
          name="category"
          placeholder="Category"
          onChange={handleChange}
        />

        <br /><br />

        <input
          name="duration"
          type="number"
          placeholder="Duration"
          onChange={handleChange}
        />

        <br /><br />

        <input
          name="caloriesBurned"
          type="number"
          placeholder="Calories Burned"
          onChange={handleChange}
        />

        <br /><br />

        <button type="submit">
          Save Workout
        </button>
      </form>
    </div>
  );
}

export default AddWorkout;