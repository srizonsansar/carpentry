import { TestimonialsContent } from "../BasicData"
import FAQItems from "../Components/FAQItems"
import InnerIntro from "../Layouts/InnerIntro"

const TestimonialsPage = () => {
    return (
        
        <>
        
            <InnerIntro pageName="Testimonials" titleText="What people say about us" />

            <ListTestimonials />

            <FAQItems />

        </>
        
    )
}

const ListTestimonials = () => {

    return(

        <section className="TestimonialsListPage">
            <div className="container">
                <div className="TestimonialsListPage__list">
                    {TestimonialsContent.map( (item) => {
                        const {id, name, company, photo, message} = item
                        return(
                            <div key={id} className="TestimonialsListPage__list__item">
                                <div className="testimonialsCard">
                                    <div className="testimonialsCard__content">
                                        {message.map( (text, index) => (
                                            <p key={index}>{text}</p>
                                        ))}
                                    </div>
                                    <div className="testimonialsCard__data">
                                        <img src={photo} alt={name} />
                                        <div className="testimonialsCard__data__name">{name}</div>
                                        <div className="testimonialsCard__data__company">{company}</div>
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

export default TestimonialsPage