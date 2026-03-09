import { Link } from "react-router-dom";
import '../style/Navbar.scss';

const Navbar = ()=>(
    <nav className="navbar">
        <Link to="/">Accueil</Link>
        <Link to="/projects">Projets</Link>
        <Link to="/contact">Contact</Link>
    </nav>
);

export default Navbar;