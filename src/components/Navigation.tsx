import { Link } from "react-router-dom"

function Navigation() {
    return(
        <>
        <nav>
            <Link to="/">Home</Link>
            <Link to="/contacts">Contacts</Link>
            <Link to="/about">About</Link>
            <Link to="/controlled">Controlled</Link>
            <Link to="/uncontrolled">Uncontrolled</Link>
        </nav>
        </>
    )
}
export default Navigation