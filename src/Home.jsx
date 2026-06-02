 import React from "react";
 import profile from "./assets/profile.jpg"
 import { FaGithub, FaInstagram, FaWhatsapp, FaGoogle } from "react-icons/fa";


 function Front(){

    return(
        <div>
 
 
 <section className="home" id="home">
  <div className="home-container">

    {/* Left Side */}
    <div className="home-text">
      <h1>Hi, I'm Gopi 👋</h1>
      <p>Frontend Developer | React Developer</p>

      <div className="home-buttons">
        <button   className="btn-1"
  onClick={() =>
    document.getElementById("project").scrollIntoView({
      behavior: "smooth"
    })
  }>View Projects</button>
        
      </div>
      <div className="social-links">
  <a
    href="https://github.com/gopi18457"
    target="_blank"
    rel="noopener noreferrer"
  ><FaGithub />
    GitHub
  </a>

  <a
    href="mailto:gopigokul8062@gmail.com"
    target="_blank"
    rel="noopener noreferrer"
  ><FaGoogle />
    Gmail
  </a>

  <a
    href="https://wa.me/919965165737"
    target="_blank"
    rel="noopener noreferrer"
  ><FaWhatsapp />
    WhatsApp
  </a>

  <a
    href="https://instagram.com/_gopi._.x_"
    target="_blank"
    rel="noopener noreferrer"
  ><FaInstagram />
    Insta
  
  </a>
</div>
    </div>

    {/* Right Side */}
    <div className="home-image">
       <div className="profile-border"> 
      <img src={profile} alt="profile" />
      </div>
    </div>

  </div>
</section>
    </div>
  );
}

export default Front; 