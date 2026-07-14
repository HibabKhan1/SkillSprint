import { useState } from "react";


function SkillCard({

skill,

progress,

deleteSkill,

updateSkill

}){


const [edit,setEdit] = useState(false);


const [newProgress,setNewProgress] = useState(progress);





return(

<div className="skill-card">



<div className="skill-header">


<h3>
{skill}
</h3>


<span>
{progress}%
</span>


</div>





<div className="progress-bar">

<div

className="progress-fill"

style={{width:`${progress}%`}}

>

</div>

</div>







{

edit

?

(

<div>


<input

type="number"

min="0"

max="100"

value={newProgress}

onChange={(e)=>setNewProgress(e.target.value)}

/>




<button

className="save-btn"

onClick={()=>{


updateSkill(newProgress);


setEdit(false);


}}

>

Save

</button>


</div>

)

:

(

<div className="skill-actions">


<button

onClick={()=>setEdit(true)}

>

✏️ Edit

</button>




<button

className="delete-btn"

onClick={deleteSkill}

>

🗑 Delete

</button>



</div>

)

}




</div>

);


}


export default SkillCard;