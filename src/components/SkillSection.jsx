import { useState, useEffect } from "react";
import SkillCard from "./SkillCard";
import SkillStats from "./SkillStats";

function SkillSection(){


const [skills,setSkills] = useState(()=>{

const savedSkills = localStorage.getItem("skills");

return savedSkills
? JSON.parse(savedSkills)
: [];

});



const [skillName,setSkillName] = useState("");

const [skillProgress,setSkillProgress] = useState("");





useEffect(()=>{


localStorage.setItem(

"skills",

JSON.stringify(skills)

);


},[skills]);







function addSkill(){


const progress = Number(skillProgress);



if(skillName.trim()===""){
return;
}



if(progress < 0 || progress > 100){
return;
}




const newSkill={

skill:skillName,

progress:progress

};




setSkills([

...skills,

newSkill

]);



setSkillName("");

setSkillProgress("");



}







function deleteSkill(index){


const updatedSkills = skills.filter(

(item,i)=>i!==index

);



setSkills(updatedSkills);


}







function updateSkill(index,newProgress){


const updatedSkills = skills.map((item,i)=>{


if(i===index){


return{

...item,

progress:Number(newProgress)

};


}



return item;


});



setSkills(updatedSkills);


}









return(

<div>

<SkillStats skills={skills}/>

<h2>
💻 Skills Progress
</h2>






<div className="skill-form">


<input

placeholder="Skill name"

value={skillName}

onChange={(e)=>setSkillName(e.target.value)}

/>





<input

type="number"

min="0"

max="100"

placeholder="Progress %"

value={skillProgress}

onChange={(e)=>setSkillProgress(e.target.value)}

/>




<button onClick={addSkill}>
Add Skill
</button>



</div>








{

skills.length===0

?

(

<div className="empty-state">

<h3>
🚀 Start Your Skill Journey
</h3>

<p>
No skills added yet. Add your first skill.
</p>


</div>

)

:

(

skills.map((item,index)=>(


<SkillCard


key={index}


skill={item.skill}


progress={item.progress}



deleteSkill={()=>deleteSkill(index)}


updateSkill={(value)=>updateSkill(index,value)}



/>


))

)


}



</div>

);


}



export default SkillSection;