export default function BMICard({ bmi }) {

  const value = Number(bmi.bmi).toFixed(1);

  let status = "";
  let color = "";

  if (value < 18.5) {

    status = "Underweight";
    color = "#3b82f6";

  } else if (value < 25) {

    status = "Normal";
    color = "#22c55e";

  } else if (value < 30) {

    status = "Overweight";
    color = "#f59e0b";

  } else {

    status = "Obese";
    color = "#ef4444";

  }

  return (

    <div className="bmi-card">

      <h2>Your BMI</h2>

      <div
        className="bmi-circle"
        style={{
          borderColor: color,
        }}
      >

        {value}

      </div>

      <h3
        style={{
          color,
        }}
      >

        {status}

      </h3>

    </div>

  );

}