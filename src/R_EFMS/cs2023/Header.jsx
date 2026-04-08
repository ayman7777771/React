import { Link } from "react-router-dom";
import './n.css'
export default function Header(){

    return(
        <>
        <nav>
            <Link to="/">Liste des stg</Link>
            <Link to="/dd">dd</Link>

        </nav>
        </>
    )
}