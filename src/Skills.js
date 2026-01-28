import React from "react";
import "./Skills.css";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaServer } from "react-icons/fa";

function Skills({ dark }) {
  return (
    <div className={`skills ${dark ? "dark" : ""}`}>
      <h2>My Skills</h2>

      <div className="skills-grid">

        <div className="skill-row">
          <FaHtml5 className="icon html-icon" />
          <span>HTML</span>
          <div className="bar"><div className="fill html">75%</div></div>
        </div>

        <div className="skill-row">
          <FaCss3Alt className="icon css-icon" />
          <span>CSS</span>
          <div className="bar"><div className="fill css">60%</div></div>
        </div>

        <div className="skill-row">
          <FaJs className="icon js-icon" />
          <span>JavaScript</span>
          <div className="bar"><div className="fill js">45%</div></div>
        </div>

        <div className="skill-row">
          <FaReact className="icon react-icon" />
          <span>React</span>
          <div className="bar"><div className="fill react">50%</div></div>
        </div>

        <div className="skill-row">
          <FaServer className="icon backend-icon" />
          <span>Backend</span>
          <div className="bar"><div className="fill backend">35%</div></div>
        </div>

      </div>
    </div>
  );
}

export default Skills;
