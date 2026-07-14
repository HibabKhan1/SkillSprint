import {useState,useEffect} from "react";
import AchievementCard from "./AchievementCard";


function AchievementSection(){


const [achievements,setAchievements]=useState(()=>{


const saved = localStorage.getItem("achievements");


return saved
? JSON.parse(saved)
: [];


});



const [form,setForm]=useState({

title:"",

category:"",

date:"",

link:""

});







useEffect(()=>{


localStorage.setItem(

"achievements",

JSON.stringify(achievements)

);


},[achievements]);








function handleChange(e){


setForm({

...form,

[e.target.name]:e.target.value


});


}








function addAchievement(){


if(form.title.trim()===""){

return;

}



setAchievements([

...achievements,

form

]);




setForm({

title:"",

category:"",

date:"",

link:""

});


}







function deleteAchievement(index){


setAchievements(

achievements.filter(

(item,i)=>i!==index

)

);


}








return(

<div className="achievement-section">


<h2>
🏆 Achievements
</h2>





<input

name="title"

placeholder="Achievement title"

value={form.title}

onChange={handleChange}

/>





<input

name="category"

placeholder="Category (Certificate, Award)"

value={form.category}

onChange={handleChange}

/>






<input

name="date"

placeholder="Completion date"

value={form.date}

onChange={handleChange}

/>






<input

name="link"

placeholder="Certificate link"

value={form.link}

onChange={handleChange}

/>





<button onClick={addAchievement}>

Add Achievement

</button>








{

achievements.map((item,index)=>(


<AchievementCard


key={index}


title={item.title}


category={item.category}


date={item.date}


link={item.link}


deleteAchievement={()=>deleteAchievement(index)}


/>


))


}




</div>

);


}


export default AchievementSection;