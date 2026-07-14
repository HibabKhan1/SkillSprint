// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <section id="center">
//         <div className="hero">
//           <img src={heroImg} className="base" width="170" height="179" alt="" />
//           <img src={reactLogo} className="framework" alt="React logo" />
//           <img src={viteLogo} className="vite" alt="Vite logo" />
//         </div>
//         <div>
//           <h1>Get started</h1>
//           <p>
//             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
//           </p>
//         </div>
//         <button
//           type="button"
//           className="counter"
//           onClick={() => setCount((count) => count + 1)}
//         >
//           Count is {count}
//         </button>
//       </section>

//       <div className="ticks"></div>

//       <section id="next-steps">
//         <div id="docs">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#documentation-icon"></use>
//           </svg>
//           <h2>Documentation</h2>
//           <p>Your questions, answered</p>
//           <ul>
//             <li>
//               <a href="https://vite.dev/" target="_blank">
//                 <img className="logo" src={viteLogo} alt="" />
//                 Explore Vite
//               </a>
//             </li>
//             <li>
//               <a href="https://react.dev/" target="_blank">
//                 <img className="button-icon" src={reactLogo} alt="" />
//                 Learn more
//               </a>
//             </li>
//           </ul>
//         </div>
//         <div id="social">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#social-icon"></use>
//           </svg>
//           <h2>Connect with us</h2>
//           <p>Join the Vite community</p>
//           <ul>
//             <li>
//               <a href="https://github.com/vitejs/vite" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#github-icon"></use>
//                 </svg>
//                 GitHub
//               </a>
//             </li>
//             <li>
//               <a href="https://chat.vite.dev/" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#discord-icon"></use>
//                 </svg>
//                 Discord
//               </a>
//             </li>
//             <li>
//               <a href="https://x.com/vite_js" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#x-icon"></use>
//                 </svg>
//                 X.com
//               </a>
//             </li>
//             <li>
//               <a href="https://bsky.app/profile/vite.dev" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#bluesky-icon"></use>
//                 </svg>
//                 Bluesky
//               </a>
//             </li>
//           </ul>
//         </div>
//       </section>

//       <div className="ticks"></div>
//       <section id="spacer"></section>
//     </>
//   )
// }

// export default App




// function App() {
// const name="Hibab"
// const age=19
// const semester=5
// const cgpa=3.925
// const favouriteDrama="Mouse"
// const favouriteLanguage="Urdu"
// const internship="Al khidmat"

// return(
//   <div>
//     <p>Name:{name}</p>
//     <p>Age:{age}</p>
//     <p>Semester:{semester}</p>
//     <p>Cgpa:{cgpa}</p>
//     <p>Best Drama:{favouriteDrama}</p>
//     <p>Mother language:{favouriteLanguage}</p>
//     <p>Appointed at {internship} for internship</p>
//   </div>
// )
// }

// export default App;



// import ProfileCard from "./ProfileCard";

// function App() {
//   return (
//     <div>
//       <ProfileCard

// name="Hibab Khan"

// department="Computer Systems Engineering"

// cgpa={3.93}

// drama="Mouse"

// />
// <ProfileCard

// name="Fariha"

// department="Software Engineering"

// cgpa={4.00}

// drama="Flower of Evil"

// />
//     </div>
//   );
// }

// export default App;



// function App() {

//   const skills = [
//  "Python",
//  "JavaScript",
//  "React",
//  "SQL",
//  "GitHub"
// ];

//   return (
  //   <div>

  //     <h1>My Skills</h1>

  //     {
  //       skills.map((skill) => (
  //         <p key={skill}>{skill}</p>
  //       ))
  //     }

  //   </div>
  // );
// }

// export default App;




// function App() {

// const projects = [
//  {
//    name:"CrimeDB",
//    tech:"Python Flask MySQL"
//  },

//  {
//    name:"Amazon Clone",
//    tech:"HTML CSS JavaScript"
//  }
// ];
// return (
//       <div>

//       <h1>My Skills</h1>

//       {
//         projects.map((project) => (
//           <div>
//       <h2>{project.name}</h2>
//       <p>{project.tech}</p>
//     </div>
//         ))
//       }

//     </div>
//   );
// }
// export default App;




// import ProjectCard from "./ProjectCard";

// function App() {

//   const projects = [
//     {
//       name: "CrimeDB",
//       tech: "Python Flask MySQL"
//     },

//     {
//       name: "Amazon Clone",
//       tech: "HTML CSS JavaScript"
//     }
//   ];

//   return (
//     <div>

//       <h1>My Projects</h1>

//       {
//         projects.map((project) => (
//           <ProjectCard
//             key={project.name}
//             name={project.name}
//             tech={project.tech}
//           />
//         ))
//       }

//     </div>
//   );
// }

// export default App;


import ChallengeSection from "./components/ChallengeSection";
import ExportProfile from "./components/ExportProfile";
import DashboardOverview from "./components/DashboardOverview";
import AcademicProfile from "./components/AcademicProfile";
import AchievementSection from "./components/AchievementSection";
import SkillSection from "./components/SkillSection";
import TaskSection from "./components/TaskSection";
import NotesSection from "./components/NotesSection";
import "./App.css";



function App(){


return(

<div className="app">


<h1>
SkillSprint 🚀
</h1>


<p className="subtitle">
Track • Learn • Grow
</p>


<DashboardOverview />

<TaskSection />

<SkillSection />

<AchievementSection />

<AcademicProfile />

<ChallengeSection />

<NotesSection/>

<ExportProfile/>

</div>

);


}


export default App;