import AppNavbar from "../components/AppNavbar.jsx";
import {Container} from "reactstrap";


const Splash = () => {
    return (
        <div>
            <div> <AppNavbar /> </div>
            <div className="logo-wrapper">
                <Container id="logo-Container">
            <img src="src/assets/images/beancan.PNG" alt="beancan" width="300" height="300"></img>
                </Container>
                </div>
        </div>
    )
}
export default Splash;
