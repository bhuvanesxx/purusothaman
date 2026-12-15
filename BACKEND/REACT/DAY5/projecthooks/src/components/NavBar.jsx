import Home from '../pages/Home'
import About from '../pages/About'
import Students from '../pages/Students'
import { Routes, Route } from 'react-router-dom'


const NavBar = () => {
  return (
    <> 
    
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/students" element={<Students />} />
    </Routes>
    </>
  )
}

export default NavBar


