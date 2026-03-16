
import { Navbar } from './sections/Navbar'
import {Hero} from './sections/Hero'
import About from './sections/About'
import Projects from './sections/Projects'
import Contact from './sections/Contact'
import Footer from './sections/Footer'
import Experiance from './sections/Experiance'
export const App = () => {
  return (
    <div className='min-h-screen w-screen m-0 p-0  bg-black overflow-auto'>
      <Navbar/>
      <Hero/>
      <About/>
      <Projects/>
      < Experiance />
      <Contact/>
      <Footer />
    </div>
  )
}
export default App
