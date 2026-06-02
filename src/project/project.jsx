import React from "react";
import "./project.css"

import project1 from "../assets/Screenshot 2026-05-27 153629.png"
import project2 from "../assets/Screenshot 2026-05-27 153831.png"
import project3 from "../assets/Screenshot 2026-05-27 153901.png"
import project4 from "../assets/Screenshot 2026-05-27 153928.png"
import project5 from "../assets/Screenshot 2026-05-27 154016.png"
import project6 from "../assets/Screenshot 2026-05-27 154045.png"
import project7 from "../assets/Screenshot 2026-05-27 154045.png"
import project8 from "../assets/Screenshot 2026-06-01 165344.png"
import project9 from "../assets/Screenshot 2026-06-01 183208.png"










const porjectData = [
  {
    id: 1,
    image: project1,
    title: "css-animation-biuld",
    description: "Creative CSS animations with smooth hover and scroll effects.",
    btn1: "Watch",
    btn2: "Source Code",
    link1:"https://css-animation-biuld.netlify.app/",
    link2:"https://github.com/gopi18457/css-animation"
  },
   {
    id: 9,
    image: project9,
    title: "React Dashboard",
    description: "Responsive dashboard UI with cards.",
    btn1: "Live",
    btn2: "Source Code",
    link1:"https://groq-chat-app-eosin.vercel.app/",
    link2:"https://github.com/gopi18457/groq-chat-app"
  },
   {
    id: 8,
    image: project8,
    title: "Creative Design",
    description: "Social media designs using Canva.",
    btn1: "View code",
    btn2: "Details",
    link1:"https://github.com/gopi18457/my-chat-app"
  },


  {
    id: 2,
    image: project2,
    title: "Ai-Chat-Bot",
    description: "Smart AI chatbot website built using React and modern UI design.",
    btn1: "Live Demo",
    btn2: "Details",
    link1:"https://ai-chat-bot56.netlify.app/",
    link2:""
  },

  {
    id: 3,
    image: project3,
    title: "Quiz App",
    description: "Interactive quiz application with score tracking and modern UI.",
    btn1:  "Live Demo",
    btn2: "More",
    link1:"https://quiz-game-play-my.netlify.app/",
    link2:"https://github.com/gopi18457/Quiz-Game"
  },
  {
    id: 4,
    image: project4,
    title: "Weather App",
    description: "Real-time weather application with temperature and forecast updates.",
    btn1: "View",
    btn2: "Code",
    link1:"https://weather-for-yuu.netlify.app/",
    link2:"https://github.com/gopi18457/wather2"
  },

  {
    id: 5,
    image: project5,
    title: "Flix Cards",
    description:  "Movie browsing website with modern cards and smooth UI design.",
    btn1: "Demo",
    btn2: "Github",
    link1:"https://flixicards.netlify.app/",
    link2:"https://github.com/gopi18457/Flixi-Cards"
  },

  {
    id: 6,
    image: project6,
    title:"Password Generator",
    description: "Secure password generator with random strong password creation.",
    btn1: "Demo",
    btn2: "Info",
    link1:"https://passwordgenarater6.netlify.app/",
    link2:"https://github.com/gopi18457/PasswordGenarater"
  },

  
  
 

  
];

function Portfolio() {
  return (
    <section id="project" className="portfolio-section">
      

      <div className="portfolio-container">
        {porjectData.map((item) => (
          <div className="portfolio-card" key={item.id}>
            
            <div className="portfolio-img">
              <img src={item.image} alt={item.title} />
            </div>

            <div className="portfolio-content">
              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <div className="portfolio-buttons">
                <a href={item.link1} target="_blank">{item.btn1}</a>
                <a href={item.link2}  target="_blank">{item.btn2}</a>
              </div>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}

export default Portfolio;