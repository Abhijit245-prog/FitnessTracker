export default function StreakCard({ streak }) {

  return (

    <div className="streak-card">

      <div className="streak-item">

        <h3>🔥 Current Streak</h3>

        <h1>{streak.currentStreak}</h1>

        <p>Days</p>

      </div>

      <div className="streak-item">

        <h3>🏆 Longest Streak</h3>

        <h1>{streak.longestStreak}</h1>

        <p>Days</p>

      </div>

      <div className="streak-item">

        <h3>📅 Last Workout</h3>

        <h2>{streak.lastWorkoutDate}</h2>

      </div>

      <div className="streak-item">

        <h3>Status</h3>

        <h2>

          {streak.workedOutToday
            ? "✅ Worked Out Today"
            : "❌ Workout Pending"}

        </h2>

      </div>

    </div>

  );

}