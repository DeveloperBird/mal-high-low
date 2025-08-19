import './css/App.css'
import NavBar from './components/NavBar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import LeaderBoard from './pages/LeaderBoard'


function App() {
  return(
    <div className= "main-content">
      <NavBar />
        <Routes>
          <Route path = "/" element = {<Home />} />
          <Route path = "/LeaderBoard" element = {<LeaderBoard />} />
        </Routes>
    </div>
  )
}

export default App
