export default function GoalCard({
  goal,
  onComplete,
  onDelete,
}) {
  return (
    <div className="goal-card">

      <div>

        <h4>{goal.title}</h4>

        <p>{goal.description}</p>

      </div>

      <div className="goal-footer">

        <div>

          <small>
            📅 {goal.targetDate}
          </small>

          <br />

          <span
            className={
              goal.completed
                ? "completed"
                : "pending"
            }
          >
            {goal.completed
              ? "Completed"
              : "In Progress"}
          </span>

        </div>

        <div className="goal-actions">

          {!goal.completed && (
            <button
              className="btn btn-success"
              onClick={() => onComplete(goal.id)}
            >
              ✓ Complete
            </button>
          )}

          <button
            className="btn btn-danger"
            onClick={() => onDelete(goal.id)}
          >
            Delete
          </button>

        </div>

      </div>

    </div>
  );
}