import React from "react";

import SkillCard from './Skill';

import './App.css';

function Items() {
  return (
    <div className="card-grid">

         <SkillCard
         className="left-card"
        icon="⚛️"
        name="React"
        level="expert"
        percent={92}
        iconBg="#E6F1FB"
        barColor="#378ADD"
        description="Hooks, context & component architecture"
      />

      {/* 7. Card 2 — Python */}
      <SkillCard
      className="right-card"
        icon="🐍"
        name="Python"
        level="advanced"
        percent={78}
        iconBg="#EAF3DE"
        barColor="#639922"
        description="APIs, data scripts & automation"
      />

      <SkillCard
  className="right-card"
  icon="🚀"
  name="JavaScript"
  level="advanced"
  percent={88}
  iconBg="#FFF8CC"
  barColor="#F7DF1E"
  description="DOM, ES6, APIs & interactive web apps"
/>
    <SkillCard
  className="right-card"
  icon="🎯"
  name="CSS"
  level="advanced"
  percent={85}
  iconBg="#EAF2FF"
  barColor="#1572B6"
  description="Flexbox, grid, animation & responsive UI"
/>

     <SkillCard
  className="left-card"
  icon="🌐"
  name="HTML"
  level="expert"
  percent={95}
  iconBg="#FFE7D6"
  barColor="#E34F26"
  description="Semantic tags & responsive structure"
/>

     <SkillCard
  className="left-card"
  icon="🎨"
  name="Canva"
  level="mid"
  percent={70}
  iconBg="#E6F7FF"
  barColor="#00C4CC"
  description="Social posts, thumbnails & UI designs"
/>

      

      <SkillCard
  className="left-card"
  icon="🎬"
  name="CapCut"
  level="advanced"
  percent={94}
  iconBg="#F3F4F6"
  barColor="#d33434"
  description="Video editing, transitions & reel creation"
/>
<SkillCard
  className="left-card"
  icon="🤖"
  name="Prompt Writing"
  level="advanced"
  percent={65}
  iconBg="#EEE7FF"
  barColor="#8B5CF6"
  description="AI prompts for design, content & coding"
/>


    </div>



  )
}

export default Items