import WorkoutCard from "./WorkoutCard";

export default function WorkoutHistory({
  workouts,
  onDelete,
}) {

  if (!workouts || workouts.length === 0) {

    return (

      <div className="empty-workout">

        <div className="empty-icon">

          💪

        </div>

        <h2>No Workouts Yet</h2>

        <p>

          Start tracking your fitness journey by adding your first workout.

        </p>

      </div>

    );

  }

  return (

    <div className="history-section">

      <div className="history-header">

        <h2>

          🏋 Workout History

        </h2>

        <span>

          {workouts.length} Workouts

        </span>

      </div>

      {workouts.map((workout) => (

        <WorkoutCard
          key={workout.id}
          workout={workout}
          onDelete={onDelete}
        />

      ))}

    </div>

  );

}