export default function GoalProgress({

completed,

total

}){

const percent=

total===0

?0

:Math.round(

(completed/total)*100

);

return(

<div className="progress-card">

<h3>

Goal Progress

</h3>

<div className="progress-circle">

<h1>

{percent}%

</h1>

</div>

<p>

{completed} of {total} Goals Completed

</p>

</div>

);

}