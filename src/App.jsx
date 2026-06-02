import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'

import './App.css'
import Navbar from "./Nav"
import Front from './Home'
import About from './about'
import pro from './assets/profile.jpg'
import Skill from './Skill'


function App() {

   
   

   const navItems = [
  { id: 1, name: "Home", link: "#home" },
  { id: 2, name: "About", link: "#about" },
  { id: 3, name: "Skills", link: "#skill" },
  { id: 4, name: "Projects", link: "#project" },
  { id: 5, name: "Contact", link: "#contact" }
];
   




   return <Navbar items={navItems} />;



   
   <Front />

   
   


  


  
}

export default App;
