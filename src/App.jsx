import { Routes, Route } from 'react-router-dom'
import './App.css'
import Navbar from './Navbar'
import Home from './Home'
import MobilityProgram from './MobilityProgram'

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/program" element={<MobilityProgram />} />
      </Routes>
    </>
  )
}

export default App
