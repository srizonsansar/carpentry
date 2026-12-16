import AboutComponent from "../Components/AboutIntro";
import InnerIntro from "../Layouts/InnerIntro";

const HistoryTimeLine = [

    {
        id: 1,
        year: "2025",
        image: "https://projects.devnava.com/projects-media/carpentry/1.jpg",
        title: "Building for the future",
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio pariatur eligendi in? Tempore eveniet earum dolor provident? Ea pariatur nobis quasi architecto beatae quam?"
    },
    {
        id: 2,
        year: "2020",
        image: "https://projects.devnava.com/projects-media/carpentry/2.jpg",
        title: "Growing with innovation",
        text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reprehenderit nesciunt illum ducimus earum consequuntur recusandae quis pariatur quod consequatur odit?"
    },
    {
        id: 3,
        year: "2015",
        image: "https://projects.devnava.com/projects-media/carpentry/3.jpg",
        title: "Expanding our expertise",
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae reiciendis aliquid voluptate. Fugiat quisquam itaque accusantium, delectus dolore repudiandae suscipit."
    },
    {
        id: 4,
        year: "2010",
        image: "https://projects.devnava.com/projects-media/carpentry/4.jpg",
        title: "Where it all began",
        text: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eligendi atque accusantium laboriosam reiciendis quidem eius porro impedit accusamus facere aliquid nesciunt nobis, minus sunt?"
    },

]

const AboutPage = () => {
    return (

        <>
        
            <InnerIntro pageName="About Us" titleText="Expert Carpenter Services for your Home and WorkPlace" pageURL="/about-us" />

            <AboutComponent />

            <CompanyHistory />

        </>

    )
}

const CompanyHistory = () => {

    return(
        <section className="companyHistory">
            <div className="container">
                <div className="companyHistory__patch">
                    <span>Company History</span>
                </div>
                <h2 className="companyHistory__title">Our journey of crafting quality <span className="block">woodwork solutions</span></h2>
                <div className="companyHistory__timeline">
                    {HistoryTimeLine.map( (item) => {
                        const {id, year, image, title, text} = item
                        return(
                            <div className="companyHistory__timeline__item" key={id}>
                                <div className="timelineCard">
                                    <div className="timelineCard__picture">
                                        <img src={image} alt={title} />
                                    </div>
                                    <div className="timelineCard__content">
                                        <div className="timelineCard__content__date">
                                            <span>{year}</span>
                                        </div>
                                        <h3 className="timelineCard__content__title">{title}</h3>
                                        <p className="timelineCard__content__text">{text}</p>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )

}

export default AboutPage;