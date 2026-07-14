function SkillStats({skills}){


const totalSkills = skills.length;



const averageProgress = totalSkills === 0
? 0
: Math.round(
skills.reduce(
(sum,item)=>sum+item.progress,
0
)/totalSkills
);




let topSkill = "No skills yet";


if(totalSkills > 0){

const highest = skills.reduce(
(prev,current)=>
prev.progress > current.progress
? prev
: current
);


topSkill = highest.skill;

}




return(

<div className="stats-card">


<h2>
📊 Skill Statistics
</h2>



<div className="stats-container">


<div>

<h3>
{totalSkills}
</h3>

<p>
Total Skills
</p>

</div>




<div>

<h3>
{averageProgress}%
</h3>

<p>
Average Progress
</p>

</div>




<div>

<h3>
{topSkill}
</h3>

<p>
Strongest Skill
</p>

</div>



</div>


</div>

);


}


export default SkillStats;