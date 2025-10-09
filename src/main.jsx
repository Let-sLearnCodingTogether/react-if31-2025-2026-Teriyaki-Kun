import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./assets/style.css"
import UserProfile from './components/UserProfile'
import Logo from './components/Logo'
import { Login } from './pages/public/authentication/Login'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div>
      <Login/>
      <Logo/>     

    </div>
    
  </StrictMode>,
)
