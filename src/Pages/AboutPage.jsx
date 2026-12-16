import AboutComponent from "../Components/AboutIntro";
import InnerIntro from "../Layouts/InnerIntro";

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
            </div>
        </section>
    )

}

export default AboutPage;