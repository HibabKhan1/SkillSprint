function AchievementCard({

title,

category,

date,

link,

deleteAchievement


}){


return(

<div className="achievement-card">


<h3>
🏆 {title}
</h3>


<p>
Category: {category}
</p>


<p>
Date: {date}
</p>



{

link &&

<a 

href={link}

target="_blank"

>

View Certificate

</a>

}





<br/>


<button onClick={deleteAchievement}>

🗑 Delete

</button>



</div>

);


}


export default AchievementCard;