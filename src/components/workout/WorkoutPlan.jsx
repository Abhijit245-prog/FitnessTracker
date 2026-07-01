import "./WorkoutPlan.css";

export default function WorkoutPlan({ plan }) {

  if (!plan) return null;

  let data = plan;

  try {

    if (typeof plan === "string") {
      data = JSON.parse(plan);
    }

    else if (plan.fullResponse) {
      data =
        typeof plan.fullResponse === "string"
          ? JSON.parse(plan.fullResponse)
          : plan.fullResponse;
    }

    else if (plan.workoutJson) {
      data =
        typeof plan.workoutJson === "string"
          ? JSON.parse(plan.workoutJson)
          : plan.workoutJson;
    }

  } catch (error) {

    return (
      <div className="alert alert-danger">
        Unable to display workout plan.
      </div>
    );

  }

  if (!data.workoutPlan) {

    return (
      <div className="alert alert-warning">
        Workout plan not found.
      </div>
    );

  }

  return (

    <div className="workout-section">

      <div className="section-title">

        <h2>🏋 Weekly Workout Plan</h2>

        <p>Your personalized AI training schedule.</p>

      </div>

      {data.workoutPlan.map((day, index) => (

        <div
          className="day-card"
          key={index}
        >

          <div className="day-header">

            <h3>{day.day}</h3>

            <span>{day.focus}</span>

          </div>

          <table className="exercise-table">

            <thead>

              <tr>

                <th>Exercise</th>

                <th>Sets</th>

                <th>Reps</th>

              </tr>

            </thead>

            <tbody>

              {day.exercises?.map((exercise, i) => (

                <tr key={i}>

                  <td>{exercise.name}</td>

                  <td>{exercise.sets}</td>

                  <td>{exercise.reps}</td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      ))}

    </div>

  );

}