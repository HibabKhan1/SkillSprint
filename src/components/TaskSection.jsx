import {useState,useEffect} from "react";
import TaskItem from "./TaskItem";
import ProgressCard from "./ProgressCard";


function TaskSection(){


const [task,setTask]=useState("");



const [tasks,setTasks]=useState(()=>{

const saved=localStorage.getItem("tasks");

return saved ? JSON.parse(saved):[];

});





useEffect(()=>{

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);


},[tasks]);






function addTask(){


if(task.trim()==="") return;



setTasks([

...tasks,

{
text:task,
completed:false
}

]);



setTask("");

}




function toggleTask(index){


setTasks(

tasks.map((item,i)=>{


if(i===index){

return{

...item,

completed:!item.completed

}

}


return item;


})

);



}




function deleteTask(index){


setTasks(

tasks.filter(
(item,i)=>i!==index
)

);


}





function updateTask(index,newText){


setTasks(

tasks.map((item,i)=>{


if(i===index){

return{

...item,

text:newText

}

}


return item;


})

);



}






const completedTasks = tasks.filter(
item=>item.completed
);






return(

<div>


<ProgressCard

completed={completedTasks.length}

total={tasks.length}

/>




<h2>
📝 Today's Tasks
</h2>





<div className="input-section">


<input

placeholder="Add today's goal"

value={task}

onChange={(e)=>setTask(e.target.value)}

/>



<button onClick={addTask}>
Add
</button>


</div>






{

tasks.map((item,index)=>(


<TaskItem

key={index}

task={item}

toggleTask={()=>toggleTask(index)}

deleteTask={()=>deleteTask(index)}

updateTask={(newText)=>updateTask(index,newText)}


/>


))

}





</div>


);



}


export default TaskSection;