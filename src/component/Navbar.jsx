import { Link } from "react-router-dom";
import '../component/Navbar.css'
import { useNavigate } from "react-router-dom";
import { SearchContext } from "./SearchContext";
import { useContext } from "react";

export default function Navbar(){
   const { search, setSearch } = useContext(SearchContext);
  const navigate=useNavigate()
    return(
        <div className="navbar">

        <div className="nav-left">
        <h2 className="logo" onClick={()=>navigate('/')}>Bewakoof</h2>

        <ul className="nav-links">
          <li><Link to="/Men">MEN</Link></li>
          <li><Link to="/Women">WOMEN</Link></li>
        
        </ul>
      </div>
       <div className="nav-search">
        <input type="text" placeholder="Search by product"  onChange={(e) => setSearch(e.target.value)}/>
      </div>

      <div className="nav-right">
        <Link to="/login">Login</Link>
        <Link to="/cart">Cart 🛒</Link>
      </div>
        
        </div>
    )
}