import { useState } from "react";

export default function BMIForm({
  onCalculate,
}) {

  const [form, setForm] = useState({

    height: "",

    weight: "",

  });

  const handleChange = (e) => {

    setForm({

      ...form,

      [e.target.name]: e.target.value,

    });

  };

  const submit = (e) => {

    e.preventDefault();

    onCalculate(form);

    setForm({

      height: "",

      weight: "",

    });

  };

  return (

    <div className="bmi-form">

      <form onSubmit={submit}>

        <div className="row">

          <div className="col-md-6">

            <label>Height (cm)</label>

            <input

              type="number"

              className="form-control"

              name="height"

              value={form.height}

              onChange={handleChange}

              required

            />

          </div>

          <div className="col-md-6">

            <label>Weight (kg)</label>

            <input

              type="number"

              className="form-control"

              name="weight"

              value={form.weight}

              onChange={handleChange}

              required

            />

          </div>

        </div>

        <button className="calculate-btn">

          Calculate BMI

        </button>

      </form>

    </div>

  );

}