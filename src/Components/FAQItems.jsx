import { useState } from "react";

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

const FAQItems = () => {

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

export default FAQItems;