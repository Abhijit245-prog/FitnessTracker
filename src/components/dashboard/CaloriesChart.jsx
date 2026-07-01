import {

LineChart,

Line,

ResponsiveContainer,

XAxis,

Tooltip

} from "recharts";

export default function CaloriesChart({

data

}){

return(

<div className="chart-card">

<h3>

Calories Burned

</h3>

<ResponsiveContainer
width="100%"
height={280}
>

<LineChart data={data}>

<XAxis dataKey="day"/>

<Tooltip/>

<Line
type="monotone"
dataKey="calories"
/>

</LineChart>

</ResponsiveContainer>

</div>

);

}