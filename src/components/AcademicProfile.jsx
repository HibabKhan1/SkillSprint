import {useState,useEffect} from "react";


function AcademicProfile(){


const [profile,setProfile]=useState(()=>{


const savedProfile = localStorage.getItem("profile");


return savedProfile

? JSON.parse(savedProfile)

:

{
university:"",
degree:"",
semester:"",
cgpa:""
};


});



const [editMode,setEditMode]=useState(false);





useEffect(()=>{


localStorage.setItem(

"profile",

JSON.stringify(profile)

);


},[profile]);







function handleChange(e){


setProfile({

...profile,

[e.target.name]:e.target.value

});


}







return(

<div className="academic-card">


<h2>
🎓 Academic Profile
</h2>





{

editMode

?

(

<div>


<input

name="university"

placeholder="University"

value={profile.university}

onChange={handleChange}

/>





<input

name="degree"

placeholder="Degree"

value={profile.degree}

onChange={handleChange}

/>





<input

name="semester"

placeholder="Current Semester"

value={profile.semester}

onChange={handleChange}

/>





<input

name="cgpa"

placeholder="CGPA"

value={profile.cgpa}

onChange={handleChange}

/>





<button

onClick={()=>setEditMode(false)}

>

💾 Save

</button>



</div>

)

:

(

<div className="profile-display">


<h3>
{profile.university || "University not added"}
</h3>


<p>
{profile.degree || "Degree not added"}
</p>


<p>
Semester: {profile.semester || "-"}
</p>


<p>
CGPA: {profile.cgpa || "-"}
</p>





<button

onClick={()=>setEditMode(true)}

>

✏️ Edit Profile

</button>



</div>

)

}




</div>

);


}


export default AcademicProfile;