import { useEffect, useState } from "react";
import { getWorkouts } from "../services/workoutService";

function Workouts() {
  const [workouts, setWorkouts] = useState([]);

  useEffect(() => {
    loadWorkouts();
  }, []);

  const loadWorkouts = async () => {
    try {
      const res = await getWorkouts();
      setWorkouts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: 30 }}>
      <h1>My Workouts</h1>

      {workouts.map((workout) => (
        <div
          key={workout.id}
          style={{
            background: "white",
            marginTop: 20,
            padding: 20,
            borderRadius: 10,
            boxShadow: "0 2px 10px rgba(0,0,0,.1)"
          }}
        >
          <h3>{workout.workoutName}</h3>
          <p>Duration: {workout.duration} min</p>
          <p>Calories: {workout.caloriesBurned}</p>
        </div>
      ))}
    </div>
  );
}

export default Workouts;