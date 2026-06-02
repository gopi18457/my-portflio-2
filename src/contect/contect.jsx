import React from "react";
import"./contect.css"

function Contect(){
    return(
        <section className="contact-section" id="contact">

  <div className="contact-container">

    <div className="contact-left">
      <h1>Contact Me</h1>

      <p>
        Feel free to contact me for projects, collaborations and web design work.
      </p>

      <div className="contact-info">
        <span>Email : gopigokul8062@gmail</span>
        <span>Phone : +91 9965165737</span>
        <span>Location : Tamil Nadu, India</span>
      </div>
    </div>

    <div className="contact-right">

      <form>

        <input type="text" placeholder="Your Name" />

        <input type="email" placeholder="Your Email" />

        <textarea placeholder="Your Message"></textarea>

        <button type="submit">Send Message</button>

      </form>

    </div>

  </div>

</section>
    )

}

export default Contect;