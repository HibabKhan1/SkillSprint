function ExportProfile(){



function downloadProfile(){


const profile=`

SkillSprint Student Profile


Academic:
University: NED University


Skills:
React
Python
SQL


Achievements:
Certificates and Projects


Created with SkillSprint 🚀

`;



const file=new Blob(

[profile],

{type:"text/plain"}

);



const link=document.createElement("a");


link.href=URL.createObjectURL(file);


link.download="SkillSprint_Profile.txt";


link.click();


}




return(

<div className="export-card">


<h2>
📄 Export Profile
</h2>



<button onClick={downloadProfile}>

Download Profile

</button>



</div>

);


}


export default ExportProfile;