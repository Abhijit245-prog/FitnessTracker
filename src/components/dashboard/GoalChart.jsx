import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function GoalChart({

  completed,
  remaining,

}) {

  const data = [

    {
      name: "Completed",
      value: completed,
    },

    {
      name: "Remaining",
      value: remaining,
    },

  ];

  const COLORS = [

    "#22c55e",
    "#ef4444",

  ];

  return (

    <div className="card shadow mb-4">

      <div className="card-header">

        <h3>🎯 Goal Progress</h3>

      </div>

      <div className="card-body">

        <ResponsiveContainer
          width="100%"
          height={300}
        >

          <PieChart>

            <Pie
              data={data}
              dataKey="value"
              outerRadius={100}
              label
            >

              {

                data.map((entry,index)=>(

                  <Cell
                    key={index}
                    fill={COLORS[index]}
                  />

                ))

              }

            </Pie>

            <Tooltip/>

          </PieChart>

        </ResponsiveContainer>

      </div>

    </div>

  );

}