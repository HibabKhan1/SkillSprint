import { useState, useEffect } from "react";


function ChallengeSection(){


const [challenge,setChallenge]=useState(()=>{


const saved=localStorage.getItem("challenge");


return saved

? JSON.parse(saved)

:

{

name:"",

totalDays:0,

days:[]

};


});



const [challengeName,setChallengeName]=useState("");

const [days,setDays]=useState("");





useEffect(()=>{


localStorage.setItem(

"challenge",

JSON.stringify(challenge)

);


},[challenge]);








function createChallenge(){


if(
challengeName.trim()==="" ||
days<=0
){

return;

}



const dailyTasks=[];



for(let i=1;i<=Number(days);i++){


dailyTasks.push({

day:i,

target:"",

completed:false

});


}




setChallenge({

name:challengeName,

totalDays:Number(days),

days:dailyTasks

});



setChallengeName("");

setDays("");

}





function updateTarget(index,value){


const updatedDays=challenge.days.map((item,i)=>{


if(i===index){


return{

...item,

target:value

};


}


return item;


});



setChallenge({

...challenge,

days:updatedDays

});


}







function completeDay(index){


const updatedDays=challenge.days.map((item,i)=>{


if(i===index){


return{

...item,

completed:!item.completed

};


}



return item;


});



setChallenge({

...challenge,

days:updatedDays

});


}









const completedDays=challenge.days.filter(

day=>day.completed

).length;



const progress=challenge.totalDays

?

Math.round(

(completedDays/challenge.totalDays)*100

)

:0;









return(

<div className="challenge-card">


<h2>
🔥 Challenge Tracker
</h2>




{

challenge.name

?

(

<>


<h3>
{challenge.name}
</h3>


<p>
Progress: {progress}%
</p>





{

challenge.days.map((item,index)=>(


<div key={index}>


<p>
Day {item.day}
</p>


<input

placeholder="Daily target"

value={item.target}

onChange={(e)=>
updateTarget(index,e.target.value)
}

/>



<button

onClick={()=>completeDay(index)}

>

{

item.completed

?

"Completed ✅"

:

"Complete"

}


</button>



</div>


))


}





</>


)



:

(

<>

<input

placeholder="Challenge name"

value={challengeName}

onChange={(e)=>setChallengeName(e.target.value)}

/>





<input

type="number"

placeholder="Number of days"

value={days}

onChange={(e)=>setDays(e.target.value)}

/>




<button onClick={createChallenge}>

Create Challenge 🚀

</button>


</>


)



}




</div>

);



}


export default ChallengeSection;