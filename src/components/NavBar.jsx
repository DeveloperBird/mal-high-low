import { Link } from 'react-router-dom'
import "../css/navbar.css"

function NavBar({score}){
   return(
      <div className= "navbar">
         <Link to = "/">Home</Link>
         <Link to = "/LeaderBoard">LeaderBoard</Link>
         <div className="score">Score : {score}</div>
      </div>
   )
}

export default NavBar