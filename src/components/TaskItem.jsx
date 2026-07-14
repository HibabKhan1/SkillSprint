import { useState } from "react";
import "./TaskItem.css";


function TaskItem(props){


  const [editing,setEditing] = useState(false);


  const [newText,setNewText] = useState(
    props.task.text
  );




  function saveEdit(){

    if(newText.trim()===""){
      return;
    }


    props.updateTask(newText);

    setEditing(false);

  }





  return (

    <div className="task-item">



      <input

      type="checkbox"

      checked={props.task.completed}

      onChange={props.toggleTask}

      />





      {

      editing ? (

        <input

        value={newText}

        onChange={(e)=>setNewText(e.target.value)}

        />


      ) : (


        <p

        className={
          props.task.completed
          ? "completed"
          : ""
        }

        >

        {props.task.text}

        </p>


      )

      }







      {

      editing ? (

        <button onClick={saveEdit}>
          Save
        </button>


      ) : (


        <button onClick={()=>setEditing(true)}>
          Edit
        </button>


      )

      }





      <button onClick={props.deleteTask}>
        Delete
      </button>



    </div>

  );


}



export default TaskItem;