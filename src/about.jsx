import React from "react";
import vss from "./assets/Visual_Studio_Code_1.35_icon.svg.png"
import clulde from "./assets/Claude-ai-logo.png"
import react from "./assets/GitHub_Invertocat_Logo.svg"
import tail from "./assets/images.png"


function About({pic=[]}) {
  return (
    <div>
      <section id="about"className="about-container" >
  <div>
     
    

    <p className="content">
     
       🙂Hi, I'm Gopi, a passionate Frontend Developer. I love building
      responsive👨‍💻 and user-friendly websites using HTML, CSS,
      JavaScript, and React.
      <br/>

          I have built several personal projects to improve my skills 🦾 and
             gain real-world ✍️ experience.

      <br/>

            🎊My goal is to become a professional frontend developer and work
            on modern web applications.

    </p>
    
  

    
  </div>

  
    
  


  <div className="about-image">
     <h3>Tools</h3><br/>

     
      <img src={vss} alt="" />
      <img src={clulde} alt="" />
       <img src={react} alt="" />
        <img src={ tail } alt="" />

    


     


  



   
   

   
   
  </div>

  
</section>
    </div>
  );
}

export default About;
