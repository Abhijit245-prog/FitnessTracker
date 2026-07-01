import {
  FaCalendarAlt,
  FaClock,
  FaFire,
  FaStickyNote,
  FaTrash,
} from "react-icons/fa";

export default function WorkoutCard({
  workout,
  onDelete,
}) {
  return (
    <div className="workout-history-card">

      <div className="workout-top">

        <div>

          <h3>{workout.workoutName}</h3>

          <span className="workout-date">
            <FaCalendarAlt />
            {workout.workoutDate}
          </span>

        </div>

        <button
          className="delete-workout-btn"
          onClick={() => onDelete(workout.id)}
        >
          <FaTrash />
        </button>

      </div>

      <div className="workout-stats">

        <div className="stat-box">

          <FaClock className="stat-icon blue" />

          <div>

            <small>Duration</small>

            <strong>{workout.duration} min</strong>

          </div>

        </div>

        <div className="stat-box">

          <FaFire className="stat-icon orange" />

          <div>

            <small>Calories</small>

            <strong>{workout.caloriesBurned} kcal</strong>

          </div>

        </div>

      </div>

      {workout.notes && (

        <div className="workout-notes">

          <FaStickyNote />

          <span>{workout.notes}</span>

        </div>

      )}

    </div>
  );
}