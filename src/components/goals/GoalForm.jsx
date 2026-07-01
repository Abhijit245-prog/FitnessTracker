import { useState } from "react";

export default function GoalForm({ onAdd }) {
  const [goal, setGoal] = useState({
    title: "",
    description: "",
    targetDate: "",
  });

  const handleChange = (e) => {
    setGoal({
      ...goal,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!goal.title || !goal.description || !goal.targetDate) {
      alert("Please fill all fields");
      return;
    }

    onAdd(goal);

    setGoal({
      title: "",
      description: "",
      targetDate: "",
    });
  };

  return (
    <div className="goal-form-card">

      <h3>🎯 Create New Goal</h3>

      <p>
        Stay consistent and achieve your fitness targets.
      </p>

      <form onSubmit={handleSubmit}>

        <div className="mb-3">

          <label className="form-label">
            Goal Title
          </label>

          <input
            type="text"
            name="title"
            className="form-control"
            placeholder="Example: Lose 5 kg"
            value={goal.title}
            onChange={handleChange}
            required
          />

        </div>

        <div className="mb-3">

          <label className="form-label">
            Description
          </label>

          <textarea
            rows="4"
            name="description"
            className="form-control"
            placeholder="Describe your goal..."
            value={goal.description}
            onChange={handleChange}
            required
          />

        </div>

        <div className="mb-4">

          <label className="form-label">
            Target Date
          </label>

          <input
            type="date"
            name="targetDate"
            className="form-control"
            value={goal.targetDate}
            onChange={handleChange}
            required
          />

        </div>

        <button
          type="submit"
          className="btn btn-primary w-100"
        >
          ➕ Add Goal
        </button>

      </form>

    </div>
  );
}