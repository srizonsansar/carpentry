import { Link } from "react-router-dom";

const PageNotFound = () => {
    return (
        <div className="page404">
            <h1>4<span>0</span>4</h1>
            <h2>OOPS! Page Not Found!</h2>
            <p>The page requested could not be found.<br /> This could be a spelling mistake in the url or the page has been removed.</p>
            <Link to="/">Back to home page</Link>
        </div>
    )
}

export default PageNotFound;