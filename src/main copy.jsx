import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import"./assets/css/styles.css"
import UserProfile from './components/basic/UserProfile'
import Logo from './components/logo/logo'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className="bg-emerald-500">
    <div>
      Welcome
    </div>
        <Logo/>
        <UserProfile/>
        <Logo/>
        <UserProfile 
        avatar='/public/images/1.jpg'
        username='Andre Kurniawan'
        email = 'test@gmail.com'
        />
        <Logo/>
        <UserProfile
        avatar='/public/images/2.jpg'
        username='Tamamo Cross'
        email = 'test1@gmail.com'
        />
        <Logo/>
        <UserProfile
        avatar='/public/images/3.jpg'
        username='Tokai Teio'
        email = 'test2@gmail.com'
        />
        <Logo/>
        <UserProfile
        avatar='/public/images/4.png'
        username='Oguri Cap'
        email = 'test3@gmail.com'
        />
      </div>
  </StrictMode>,
)
