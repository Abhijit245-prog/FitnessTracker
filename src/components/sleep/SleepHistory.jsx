import SleepCard from "./SleepCard";

function SleepHistory({
  sleepRecords,
  onDelete,
}) {

  if (!sleepRecords || sleepRecords.length === 0) {
    return (
      <div className="alert alert-info">
        No sleep history available.
      </div>
    );
  }

  return (
    <div className="mt-4">

      <h3 className="mb-3">
        😴 Sleep History
      </h3>

      {sleepRecords.map((sleep) => (
        <SleepCard
          key={sleep.id}
          sleep={sleep}
          onDelete={onDelete}
        />
      ))}

    </div>
  );
}

export default SleepHistory;