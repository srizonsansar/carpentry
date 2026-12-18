import { Link } from "react-router-dom";
import { BusinessDetails } from "../BasicData";

const InnerIntro = ({pageName, titleText}) => {

    return(

        <section className="innerIntro">
            <picture className="innerIntro__pic">
                <img src="https://projects.devnava.com/projects-media/carpentry/8.jpg" alt={BusinessDetails.name} />
            </picture>
            <div className="innerIntro__content">
                <div className="innerIntro__pageName">{pageName}</div>
                <h1 className="innerIntro__title">{titleText}</h1>
                <div className="innerIntro__breadcrumb"><Link to={"/"}>Home</Link> <span>//</span> {pageName}</div>
            </div>
        </section>

    )

}

export default InnerIntro;