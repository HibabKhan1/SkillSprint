function ProgressCard({completed,total}) {


const percentage = total === 0
? 0
: Math.round((completed/total)*100);


return(

<div className="progress-card">

<h3>
📊 Today's Progress
</h3>


<h2>
{completed}/{total}
</h2>


<p>
{percentage}% Complete
</p>


</div>

);


}


export default ProgressCard;