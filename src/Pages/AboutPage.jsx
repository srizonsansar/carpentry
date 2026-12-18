import { useEffect, useState } from "react";
import { BusinessDetails } from "../BasicData";
import AboutComponent from "../Components/AboutIntro";
import InnerIntro from "../Layouts/InnerIntro";
import TeamList from "../Components/TeamList";
import { Link } from "react-router-dom";

const AboutPage = () => {
    return (

        <>
        
            <InnerIntro pageName="About Us" titleText="Expert Carpenter Services for your Home and WorkPlace" pageURL="/about-us" />

            <AboutComponent />

            <CompanyHistory />

            <AboutVideo />

            <TeamList />

            <TestimonialsList />

            <FAQBlockAbout />

        </>

    )
}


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


const AboutVideo = () => {

    const [videoStatus, setVideoStatus] = useState(false)

    return(

        <section className="aboutVideo">
            
            <div className={`aboutVideo__video ${videoStatus == true ? 'active' : ''}`}>
                <div className="aboutVideo__video__cross" onClick={() => setVideoStatus(false)}>
                    <svg className="icon">
                        <use xlinkHref="#icon-cross"></use>
                    </svg>
                </div>
                <video
                    autoPlay={videoStatus}
                    loop={videoStatus}
                    muted={videoStatus}
                    playsInline={videoStatus}
                >
                    <source src="https://projects.devnava.com/projects-media/carpentry/forest.mp4" type="video/mp4"></source>
                </video>
            </div>
            <div className={`aboutVideo__banner ${videoStatus == false ? 'visible' : ''}`}>
                <div className="aboutVideo__banner__playIcon" onClick={() => setVideoStatus(true)}>
                    <svg className="icon">
                        <use xlinkHref="#icon-video"></use>
                    </svg>
                </div>
                <picture>
                    <img src="https://projects.devnava.com/projects-media/carpentry/3.jpg" alt={BusinessDetails.name} />
                </picture>
            </div>

        </section>

    )
}


const TestimonialsContent = [
    {
        id: 1,
        name: "Yasoda Karki",
        company: "Drammen University, Norway",
        photo: "https://projects.devnava.com/projects-media/carpentry/testimonials.jpg",
        message: [
            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt fugit perspiciatis dolor quam possimus eligendi consequuntur dolorum assumenda molestias! Atque cum a, rem odit nihil accusantium, repellendus velit!",
            "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Possimus officiis odio distinctio deleniti quidem reiciendis, natus obcaecati quibusdam. Similique facilis nulla ea et nam."
        ]
    },
    {
        id: 2,
        name: "Kabita Shrestha",
        company: "Lorry Restaurant, Norway",
        photo: "https://projects.devnava.com/projects-media/carpentry/testimonials.jpg",
        message: [
            "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Enim repellendus hic maxime magnam amet sunt, magni itaque. Optio!",
            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi quas velit quos laboriosam, quod voluptatem est nam distinctio sint ex."
        ]
    },
    {
        id: 3,
        name: "Samjhana Subedi",
        company: "Gaun-Ghar Restaurant, Nepal",
        photo: "https://projects.devnava.com/projects-media/carpentry/testimonials.jpg",
        message: [
            "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nobis magnam corrupti voluptatibus consequuntur recusandae veniam aliquam nostrum officia! Debitis minus labore adipisci et at?",
            "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eos ea vero vitae architecto officia, quod corrupti, libero reiciendis nostrum veritatis blanditiis perferendis non nihil?"
        ]
    },
    {
        id: 4,
        name: "Pooja Timilsina",
        company: "Hardrock Restaurant, Lisbon",
        photo: "https://projects.devnava.com/projects-media/carpentry/testimonials.jpg",
        message: [
            "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Optio repellat cumque ratione laudantium, saepe rerum eaque totam sunt sit fugiat?",
            "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Harum dicta commodi qui distinctio inventore provident corrupti nemo beatae debitis sunt."
        ]
    },
    {
        id: 5,
        name: "Niti Shah",
        company: "Fashion Club, Nepal",
        photo: "https://projects.devnava.com/projects-media/carpentry/testimonials.jpg",
        message: [
            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt qui provident porro, similique natus dolor molestiae eveniet, impedit neque harum architecto enim debitis autem.",
            "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Exercitationem voluptate architecto unde magni nostrum illo quaerat maiores, perspiciatis quis consectetur sit hic in omnis iusto quasi non quam."
        ]
    }
]

const TestimonialsList = () => {

    const [activeItem, setActiveItem] = useState(1)

    useEffect(() => {
        const id = setInterval(() => {
            setActiveItem((prev) => (prev >= 5 ? 1 : prev + 1))
        }, 5000)

        return () => clearInterval(id)
    }, [activeItem])

    return(
        <section className="testimonialsList">
            <div className="container">
                <h2 className="testimonialsList__title">Testimonials</h2>
                <h3 className="testimonialsList__titleSub">What people say about us</h3>
                <div className="testimonialsList__content">
                    <ul className="testimonialsList__list">
                        {TestimonialsContent.map( (item) => (
                            <li key={item.id} className={`testimonialsList__list__item ${activeItem == item.id ? 'active' : ''}`}>
                                {item.message.map( (messageItem, index) => (
                                    <p key={index}>{messageItem}</p>
                                ))}
                                <div className="people">
                                    <img src={item.photo} alt={item.name} />
                                    <div className="data">
                                        <div className="name">{item.name}</div>
                                        <div className="company">{item.company}</div>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                    <div className="testimonialsList__dots">
                        {TestimonialsContent.map( (item) => (
                            <div key={item.id} onClick={() => setActiveItem(item.id)} className={`testimonialsList__dots__item ${activeItem == item.id ? 'active' : ''}`}></div>
                        ))}
                    </div>
                </div>
                <div className="testimonialsList__btn">
                    <Link className="testimonialsList__btn__link" to={"/testimonials"}>View All Testimonials</Link>
                </div>
                <div className="svcList">
                    <div className="svcList__item">Custom Furniture Making</div>
                    <div className="svcList__item">Door and Window Installation</div>
                    <div className="svcList__item">Kitchen and Cabinet Work</div>
                    <div className="svcList__item">Home Repairs and Renovation</div>
                </div>
            </div>
        </section>
    )
}


const FAQData = [
    {
        id: 1,
        question: "Lorem ipsum dolor sit amet consectetur?",
        answer: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Totam iure neque rem ea quas asperiores sequi impedit eligendi provident, reiciendis commodi illo in ipsum."
    },
    {
        id: 2,
        question: "Adipisicing elit sed do eiusmod tempor?",
        answer: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Explicabo, mollitia. Temporibus alias, tenetur dolor delectus odit, reprehenderit laudantium necessitatibus earum quibusdam sint inventore veniam."
    },
    {
        id: 3,
        question: "Ut enim ad minim veniam quis nostrud?",
        answer: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam iure neque rem ea quas asperiores sequi impedit eligendi provident, reiciendis commodi, illo in ipsum."
    },
    {
        id: 4,
        question: "Duis aute irure dolor in reprehenderit?",
        answer: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Explicabo, mollitia. Temporibus alias, tenetur dolor delectus odit, reprehenderit laudantium necessitatibus earum quibusdam sint inventore veniam."
    },
    {
        id: 5,
        question: "Excepteur sint occaecat cupidatat non proident?",
        answer: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam iure neque rem ea quas asperiores sequi impedit eligendi provident, reiciendis commodi, illo in ipsum."
    },
    {
        id: 6,
        question: "Sunt in culpa qui officia deserunt mollit?",
        answer: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Explicabo, mollitia. Temporibus alias, tenetur dolor delectus odit, reprehenderit laudantium necessitatibus earum quibusdam sint inventore veniam."
    },
]

const FAQBlockAbout = () => {

    const [activeFAQ, setActiveFAQ] = useState(1)

    return(
        <section className="faqAbout">
            <div className="container">
                <div className="faqAbout__left">
                    <div className="faqAbout__patch">
                        <span>Questions</span>
                    </div>
                    <h2 className="faqAbout__title">Got Questions? We're happy to answer!</h2>
                    <div className="faqAbout__question">?</div>
                </div>
                <div className="faqAbout__right">
                    {FAQData.map( (faqItem) => {
                        const {id, question, answer} = faqItem
                        return(
                            <div key={id} className="faqAbout__right__item">
                                <div className="faqCard">
                                    <div onClick={() => setActiveFAQ(id)} className={`faqCard__questionRow ${activeFAQ == id ? 'active' : ''}`}>
                                        <h3 className="faqCard__questionRow__question">{question}</h3>
                                        <div className="faqCard__questionRow__plus">
                                            <svg className="icon">
                                                <use xlinkHref="#icon-cross"></use>
                                            </svg>
                                        </div>
                                    </div>
                                    <div className={`faqCard__answer ${activeFAQ == id ? 'visible' : ''}`}>
                                        <p>{answer}</p>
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