import SVGSprite from "./SVGSrite";
import { Route, Routes } from "react-router-dom";

import ScrollTop from "./Components/ScrollTop";

import Header from "./Layouts/Header";
import Footer from "./Layouts/Footer";

import HomePage from "./Pages/HomePage";
import AboutPage from "./Pages/AboutPage";
import ServicesPage from "./Pages/ServicesPage";
import ProjectsPage from "./Pages/ProjectsPage";
import BlogPage from "./Pages/BlogPage";
import ContactPage from "./Pages/ContactPage";
import GetQuotePage from "./Pages/GetQuotePage";
import PageNotFound from "./Pages/PageNotFound";
import TeamPage from "./Pages/TeamPage";
import TestimonialsPage from "./Pages/TestimonialsPage";

const App = () => {

    return(
        <>

            <SVGSprite />

            <ScrollTop />
        
            <Header />

            <main>

                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/about-us" element={<AboutPage />} />
                    <Route path="/services" element={<ServicesPage />} />
                    <Route path="/projects" element={<ProjectsPage />} />
                    <Route path="/blog" element={<BlogPage />} />
                    <Route path="/contact-us" element={<ContactPage />} />
                    <Route path="/get-quote" element={<GetQuotePage />} />
                    <Route path="/team" element={<TeamPage />} />
                    <Route path="/testimonials" element={<TestimonialsPage />} />
                    <Route path="*" element={<PageNotFound />} />
                </Routes>

            </main>

            <Footer />

        </>
    )
}

export default App;