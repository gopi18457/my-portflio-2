import React from "react";
import "./skill.css"
import"./index.css";


function SkillCard(props) {
  const badgeClass = `skill-level level-${props.level}`;

  return (
    
    <section id="skill">
        <div  className="card-wrapper">
        
      <div className={`skill-card ${props.className}`}>
        <div className="skill-icon" style={{ background: props.iconBg }}>
          {props.icon}
        </div>
        <span className="skill-name">{props.name}</span>
        <span className={badgeClass}>{props.level}</span>

        <div className="skill-bar-bg">
          <div
            className="skill-bar-fill"
            style={{
              width: props.percent + "%",
              background: props.barColor,
            }}
          />
        </div>
         <span className="skill-percent">{props.percent}%</span>
         <p className="skill-desc">{props.description}</p>
      </div>
      </div>
    </section>
  );
}

export default SkillCard;
