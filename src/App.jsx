import './css/App.css'
import NavBar from './components/NavBar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import LeaderBoard from './pages/LeaderBoard'
import { useState } from 'react'


function App() {

  const [score, setScore] = useState(0);

  return(
    <div className= "main-content">
      <NavBar score = {score}/>
        <Routes>
          <Route path = "/" element = {<Home setScore = {setScore}/>} />
          <Route path = "/LeaderBoard" element = {<LeaderBoard />} />
        </Routes>
    </div>
  )
}

export default App
