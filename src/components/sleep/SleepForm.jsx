import { useState } from "react";

export default function SleepForm({ onAdd }) {

  const [sleep, setSleep] = useState({
    hours: "",
    quality: "Good",
    sleepDate: "",
  });

  const handleChange = (e) => {
    setSleep({
      ...sleep,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onAdd(sleep);

    setSleep({
      hours: "",
      quality: "Good",
      sleepDate: "",
    });
  };

  return (
    <div className="sleep-form-card">

      <h2>🛌 Log Your Sleep</h2>

      <form onSubmit={handleSubmit}>

        <div className="row">

          <div className="col-md-4 mb-3">

            <label>Hours Slept</label>

            <input
              type="number"
              step="0.5"
              name="hours"
              className="form-control"
              value={sleep.hours}
              onChange={handleChange}
              required
            />

          </div>

          <div className="col-md-4 mb-3">

            <label>Sleep Quality</label>

            <select
              name="quality"
              className="form-control"
              value={sleep.quality}
              onChange={handleChange}
            >
              <option>Excellent</option>
              <option>Good</option>
              <option>Average</option>
              <option>Poor</option>
            </select>

          </div>

          <div className="col-md-4 mb-3">

            <label>Date</label>

            <input
              type="date"
              name="sleepDate"
              className="form-control"
              value={sleep.sleepDate}
              onChange={handleChange}
              required
            />

          </div>

        </div>

        <button className="save-sleep-btn">

          😴 Save Sleep

        </button>

      </form>

    </div>
  );
}