import React, { useState } from "react";
import "./App.css";
import Navbar from "./Navbar";
import Skills from "./Skills";
 import profile from "./profile.jpg";
import Projects from "./Projects";
function App() {
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? "app dark" : "app"}>

      <Navbar />

      <section id="home" className="hero">
  <div className="hero-text">
    <p className="hello">Hello, I'm samuel,</p>
    <h1>
      Product <br /> Designer
    </h1>
    <p className="location">based in ETHIOPIA</p>
   
  </div>

  <div className="hero-image">
    <div className="circle">
      <img src={profile} alt="profile" />
    </div>
  </div>
</section>


      <section id="skills">
        <Skills dark={dark} />
        <Projects />

      </section>

      <section id="contact" className="contact">
  <h2>Contact Me</h2>
  <form className="contact-form">
    <input type="text" placeholder="Your Name" required />
    <input type="email" placeholder="Your Email" required />
    <textarea placeholder="Your Message"></textarea>
    <button type="submit">Send Message</button>
  </form>
</section>


    </div>
  );
}

export default App;
