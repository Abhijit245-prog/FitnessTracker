export default function SleepCard({
  sleep,
  onDelete,
}) {
  return (
    <div className="card shadow mb-3">
      <div className="card-body">
        <h5>{sleep.sleepDate}</h5>

        <p>
          Hours Slept: {sleep.hoursSlept}
        </p>

        <p>
          Quality: {sleep.sleepQuality}
        </p>

        <button
          className="btn btn-danger"
          onClick={() => onDelete(sleep.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}