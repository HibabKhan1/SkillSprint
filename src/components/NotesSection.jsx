import {useState,useEffect} from "react";


function NotesSection(){


const [notes,setNotes]=useState(()=>{


const saved=localStorage.getItem("notes");


return saved
? JSON.parse(saved)
: [];


});


const [note,setNote]=useState("");





useEffect(()=>{


localStorage.setItem(

"notes",

JSON.stringify(notes)

);


},[notes]);






function addNote(){


if(note.trim()==="") return;



setNotes([

...notes,

note

]);


setNote("");


}




function deleteNote(index){


setNotes(

notes.filter(

(item,i)=>i!==index

)

);


}






return(

<div className="notes-section">


<h2>
📚 Learning Notes
</h2>



<input

placeholder="Write your note..."

value={note}

onChange={(e)=>setNote(e.target.value)}

/>



<button onClick={addNote}>
Add Note
</button>





{

notes.map((item,index)=>(


<div className="note-card" key={index}>


<p>
{item}
</p>


<button

onClick={()=>deleteNote(index)}

>

🗑 Delete

</button>


</div>


))


}




</div>

);


}


export default NotesSection;