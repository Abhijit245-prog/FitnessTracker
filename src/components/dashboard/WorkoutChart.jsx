import {

    ResponsiveContainer,

    BarChart,

    Bar,

    XAxis,

    Tooltip

} from "recharts";

export default function WorkoutChart({

    data

}){

return(

<div className="chart-card">

<h3>

Weekly Workouts

</h3>

<ResponsiveContainer
width="100%"
height={280}
>

<BarChart data={data}>

<XAxis dataKey="day"/>

<Tooltip/>

<Bar
dataKey="count"
radius={[6,6,0,0]}
/>

</BarChart>

</ResponsiveContainer>

</div>

);

}