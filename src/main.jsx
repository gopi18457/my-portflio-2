import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from "./App"
import Front from './Home'
import About from './about'
import profile from './assets/profile.jpg'
import Items from'./items'
import Portfolio from './project/project'
import Contect from './contect/contect'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    <App />
    <Front />
    <About />
    <Items/>
    <Portfolio/>
    <Contect />
    

    
  </StrictMode>,
)
