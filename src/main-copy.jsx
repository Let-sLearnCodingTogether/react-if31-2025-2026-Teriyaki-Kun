import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./assets/style.css"
import UserProfile from './components/UserProfile'
import Logo from './components/Logo'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className='bg-red-600'>
     <div>
       Welcome
     </div>
     <UserProfile />

     <UserProfile  
     avatar='https://avatar.iran.liara.run/public/36'
     username='Michael'
     email='test@mail.com'/>

     <Logo />
      <Logo
      logo='https://mdp.ac.id/mdp2020/wp-content/uploads/2021/07/logo-umdp-1-300x248-2.png' 
      />
    </div>
    
  </StrictMode>,
)
