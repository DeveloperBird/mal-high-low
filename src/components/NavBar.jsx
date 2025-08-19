import { Link } from 'react-router-dom'
import "../css/navbar.css"

function NavBar(){
   return(
      <div className= "navbar">
         <Link to = "/">Home</Link>
         <Link to = "/LeaderBoard">LeaderBoard</Link>
      </div>
   )
}

export default NavBar