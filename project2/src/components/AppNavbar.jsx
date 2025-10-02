import { Link } from "react-router-dom";

function AppNavbar(){
    return (
        <nav className="navbar navbar-expand-sm bg-body-tertiary" id="navbar">
            <div className="container-fluid justify-content-center" id="navbarContainer">
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse"
                        data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup"
                        aria-expanded="false" aria-label="Toggle navigation" id="navbarButton">
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse justify-content-center" id="navbarNavAltMarkup">
                    <div className="navbar-nav nav-underline">
                        <Link to="/" className="navbar-brand mx-auto" id="beancanImageClass">
                            <img src="src/assets/images/beancan.PNG" alt="Bootstrap" width="24" height="24" id="beancanImage"/>
                        </Link>
                        <Link className="nav-link" to="/">Home</Link>
                        <Link className="nav-link" to="/menu">Menu</Link>
                        <Link className="nav-link" to="/hiring">Now Hiring</Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default AppNavbar;
