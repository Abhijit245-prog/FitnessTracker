import "./WorkoutCard.css";

function WorkoutCard({ workout }) {
  return (
    <div className="workout-card">
      <div className="workout-header">
        <h3>{workout.workoutName}</h3>

        <span className="category">
          {workout.category || "Workout"}
        </span>
      </div>

      <div className="workout-body">
        <p>
          <strong>Duration:</strong> {workout.duration} min
        </p>

        <p>
          <strong>Calories Burned:</strong> {workout.caloriesBurned} kcal
        </p>

        {workout.date && (
          <p>
            <strong>Date:</strong> {workout.date}
          </p>
        )}
      </div>

      <div className="workout-footer">
        <button className="edit-btn">Edit</button>
        <button className="delete-btn">Delete</button>
      </div>
    </div>
  );
}

export default WorkoutCard;