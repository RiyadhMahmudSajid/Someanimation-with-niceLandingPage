import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustedBy from './components/TrustedBy'
import Services from './components/Services'
import OurWork from './components/OurWork'
import Teams from './components/Teams'
import ContactUs from './components/ContactUs'
import Footer from './components/Footer'



function App() {
  const [theme, setTheme] = useState(localStorage.getItem('theme')?localStorage.getItem('theme'):'light ')

  return (
    <div className='dark:bg-black'>
      <Navbar theme={theme} setTheme={setTheme}></Navbar>
      <Hero></Hero>
      <TrustedBy></TrustedBy>
      <Services></Services>
      <OurWork></OurWork>
      <Teams></Teams>
      <ContactUs></ContactUs>
      <Footer theme={theme}> </Footer>
    </div>
  )
}

export default App
