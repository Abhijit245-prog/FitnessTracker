import GoalCard from "./GoalCard";

export default function GoalList({
  goals,
  onComplete,
  onDelete,
}) {

  if (goals.length === 0) {
    return (
      <div className="alert alert-info">
        No goals found.
      </div>
    );
  }

  return (
    <div>

      {goals.map((goal) => (

        <GoalCard
          key={goal.id}
          goal={goal}
          onComplete={onComplete}
          onDelete={onDelete}
        />

      ))}

    </div>
  );
}