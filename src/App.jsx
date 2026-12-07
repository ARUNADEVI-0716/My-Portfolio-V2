import Footer from "./sections/Footer";
import Contact from "./sections/Contact";
import TechStack from "./sections/TechStack";
import Hero from "./sections/Hero";
import ShowcaseSection from "./sections/ShowcaseSection";
import FeatureCards from "./sections/FeatureCards";
import Experience from "./sections/Experience";
import Research from "./sections/Research";
import Achievements from "./sections/Achievements";
import Navbar from "./components/NavBar";

const App = () => (
    <>
        <Navbar />
        <main id="main-content" tabIndex={-1}>
            <Hero />
            <ShowcaseSection />
            <FeatureCards />
            <Experience />
            <TechStack />
            <Research />
            <Achievements />
            <Contact />
        </main>
        <Footer />
    </>
);

export default App;
