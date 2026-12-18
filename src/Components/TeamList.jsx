import { Link, useLocation } from "react-router-dom";

const teamData = [
    {
        id: 1,
        name: "Yasoda Karki",
        photo: "https://projects.devnava.com/projects-media/carpentry/testimonials.jpg",
        position: "Co-Founder",
        social: {
            facebook: "https://www.facebook.com",
            linkedIn: "https://www.linkedin.com",
            instagram: "https://www.instagram.com"
        }
    },
    {
        id: 2,
        name: "Kabita Timalsina",
        photo: "https://projects.devnava.com/projects-media/carpentry/testimonials.jpg",
        position: "Co-Founder &amp; CEO",
        social: {
            facebook: "https://www.facebook.com",
            linkedIn: "",
            instagram: "https://www.instagram.com"
        }
    },
    {
        id: 3,
        name: "Suwara Subedi",
        photo: "https://projects.devnava.com/projects-media/carpentry/testimonials.jpg",
        position: "Managing Director",
        social: {
            facebook: "https://www.facebook.com",
            linkedIn: "https://www.linkedin.com",
            instagram: ""
        }
    },
    {
        id: 4,
        name: "Jessica Gurung",
        photo: "https://projects.devnava.com/projects-media/carpentry/testimonials.jpg",
        position: "Sales and Marketing Head",
        social: {
            facebook: "",
            linkedIn: "https://www.linkedin.com",
            instagram: "https://www.instagram.com"
        }
    },
    {
        id: 5,
        name: "Sammi Shrestha",
        photo: "https://projects.devnava.com/projects-media/carpentry/testimonials.jpg",
        position: "Carpenter",
        social: {
            facebook: "",
            linkedIn: "",
            instagram: ""
        }
    },
    {
        id: 6,
        name: "Danisha Ale Magar",
        photo: "https://projects.devnava.com/projects-media/carpentry/testimonials.jpg",
        position: "Carpenter",
        social: {
            facebook: "https://www.facebook.com",
            linkedIn: "https://www.linkedin.com",
            instagram: "https://www.instagram.com"
        }
    },
    {
        id: 7,
        name: "Divya Karki",
        photo: "https://projects.devnava.com/projects-media/carpentry/testimonials.jpg",
        position: "Carpenter",
        social: {
            facebook: "https://www.facebook.com",
            linkedIn: "",
            instagram: "https://www.instagram.com"
        }
    },
]

const TeamList = () => {

    const { pathname } = useLocation()
    let limit = pathname === "/about-us" ? 4 : undefined

    return(
        <section className="teamList">
            <div className="container">
                <div className="teamList__patch">
                    <span>Team Members</span>
                </div>
                <h2 className="teamList__title">Meet the experts behind every <span className="block">woodwork project</span></h2>
                <div className="teamList__list">
                    {teamData.slice(0, limit).map( (item) => (
                        <div key={item.id} className="teamList__list__item">
                            <div className="teamCard">
                                <picture className="teamCard__pic">
                                    <img src={item.photo} alt={item.name} />
                                </picture>
                                <div className="teamCard__content">
                                    <h3>{item.name}</h3>
                                    <p>{item.position}</p>
                                    {(item.social.facebook || item.social.linkedIn || item.social.instagram) && (
                                        <ul>
                                            {item.social.facebook && (
                                                <li>
                                                    <a href={item.social.facebook} target="_blank" rel="nofollow">
                                                        <svg className="icon">
                                                            <use xlinkHref="#icon-facebook"></use>
                                                        </svg>
                                                    </a>
                                                </li>
                                            )}
                                            {item.social.linkedIn && (
                                                <li>
                                                    <a href={item.social.linkedIn} target="_blank" rel="nofollow">
                                                        <svg className="icon">
                                                            <use xlinkHref="#icon-linkedin"></use>
                                                        </svg>
                                                    </a>
                                                </li>
                                            )}
                                            {item.social.instagram && (
                                                <li>
                                                    <a href={item.social.instagram} target="_blank" rel="nofollow">
                                                        <svg className="icon">
                                                            <use xlinkHref="#icon-instagram"></use>
                                                        </svg>
                                                    </a>
                                                </li>
                                            )}
                                        </ul>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                {pathname == "/about-us" && (
                    <div className="teamList__btn">
                        <Link to="/team" className="teamList__btn__link">View All Team</Link>
                    </div>
                )}
            </div>
        </section>
    )

}

export default TeamList;