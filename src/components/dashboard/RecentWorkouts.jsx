export default function RecentWorkouts({

  workouts,

}) {

  return (

    <div className="card shadow">

      <div className="card-header">

        <h3>🏋 Recent Workouts</h3>

      </div>

      <ul className="list-group list-group-flush">

        {

          workouts.slice(0,5).map((workout)=>(

            <li
              className="list-group-item"
              key={workout.id}
            >

              <strong>

                {workout.workoutName}

              </strong>

              <br/>

              {workout.workoutDate}

            </li>

          ))

        }

      </ul>

    </div>

  );

}