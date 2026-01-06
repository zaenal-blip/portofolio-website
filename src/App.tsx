import Navbar from "./components/Navbar";
import Jumbotron from "./components/Jumbotron";
import CaseStudies from "./components/CaseStudies";
import AboutMe from "./components/AboutMe";
import Experience from "./components/Experience";
import GetInTouch from "./components/GetInTouch";

const App = () => {
  return (
    <>
      <Navbar />

      {/* HOME */}
      <section id="home">
        <Jumbotron />
      </section>

      {/* CASE STUDIES */}
      <section id="case-studies">
        <CaseStudies />
      </section>

      {/* TESTIMONIALS */}
      <section id="about-me">
         <AboutMe /> 
      </section>

      {/* RECENT WORK */}
      <section id="experience">
        <Experience />
      </section>

      {/* CONTACT */}
      <section id="get-in-touch">
        <GetInTouch />
      </section>
    </>
  );
};

export default App;
