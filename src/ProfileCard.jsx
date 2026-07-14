// import { useState } from "react";
// import "./ProfileCard.css";
// function ProfileCard() {
//   const name = "Hibab Khan";
//   const cgpa = 3.93;
//   const internship = "Al Khidmat";
//   const drama = "Mouse";
//   const email = "hibabk134@gmail.com";
//   const github = "Hibabkhan1.";
//   const color = "Black";
//   const [showContact, setShowContact] = useState(false);

//   return (
//     <div className="card">
//       <h1>{name}</h1>

//       <h4><i>Be your best self</i></h4>

//       <p>🎓 Computer Systems Engineering</p>

//       <p>CGPA: {cgpa}</p>

//       <p>Internship: {internship}</p>

//       <p>Favourite Drama: {drama}</p>

//       <p>Fav color: {color}</p>

//       <button onClick={() => setShowContact(!showContact)}>
//   {showContact ? "Hide Contact" : "Contact Me"}
// </button>
//       {showContact && (
//   <div>
//     <p>📧 {email}</p>
//     <p>💻 {github}</p>
//     <p>📞 +92 XXX XXXXXXX</p>
//   </div>
// )}
//     </div>
//   );
// }

// export default ProfileCard;