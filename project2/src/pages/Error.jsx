import {Link} from "react-router-dom";
import {Container} from "reactstrap";


const ErrorPage = () => {
    return (
        <div className="error-message-wrapper">
            <Container id="error-message-container">
            <h1>This page doesn't exist</h1>
            <Link to={"/"}>
                <button>Go back home</button>
            </Link>
            </Container>
        </div>
    )
}
export default ErrorPage;