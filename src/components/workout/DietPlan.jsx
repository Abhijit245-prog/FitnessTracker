export default function DietPlan({ plan }) {

  if (!plan) return null;

  let data = plan;

  try {

    // If backend returned JSON string
    if (typeof plan === "string") {
      data = JSON.parse(plan);
    }

    // If backend returned WorkoutPlan entity
    else if (plan.fullResponse) {
      data =
        typeof plan.fullResponse === "string"
          ? JSON.parse(plan.fullResponse)
          : plan.fullResponse;
    }

    // If backend returned workoutJson/dietJson
    else if (plan.dietJson) {
      data =
        typeof plan.dietJson === "string"
          ? JSON.parse(plan.dietJson)
          : plan.dietJson;
    }

  } catch (error) {

    console.error("Diet Parse Error:", error);

    return (
      <div className="alert alert-danger">
        Unable to display diet plan.
      </div>
    );
  }

  const summary = data.summary || {};
  const diet = data.dietPlan || {};

  return (

    <div className="card shadow mb-4">

      <div className="card-header">
        <h3>🥗 Diet Plan</h3>
      </div>

      <div className="card-body">

        <div className="row mb-4">

          <div className="col-md-4">
            <h5>Calories</h5>
            <p>{summary.dailyCalories || "-"}</p>
          </div>

          <div className="col-md-4">
            <h5>Protein</h5>
            <p>{summary.protein || "-"}</p>
          </div>

          <div className="col-md-4">
            <h5>Water</h5>
            <p>{summary.water || "-"}</p>
          </div>

        </div>

        <table className="table table-bordered">

          <tbody>

            <tr>
              <th>Breakfast</th>
              <td>{diet.breakfast || "-"}</td>
            </tr>

            <tr>
              <th>Lunch</th>
              <td>{diet.lunch || "-"}</td>
            </tr>

            <tr>
              <th>Snacks</th>
              <td>{diet.snacks || "-"}</td>
            </tr>

            <tr>
              <th>Dinner</th>
              <td>{diet.dinner || "-"}</td>
            </tr>

          </tbody>

        </table>

      </div>

    </div>

  );
}