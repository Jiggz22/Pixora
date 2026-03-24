import "./Home.css";
import Hero from "../components/Hero";
import Services from "../components/Services";
import FeaturedProjects from "../components/FeaturedProjects";
import Images from "../components/Images";
const Home = () => {
  return (
    <>
      <Hero />

      <section className="section">
        <div className="container">
          <Services />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <FeaturedProjects />
        </div>
      </section>

        <section className="section">
        <div className="container">
          <Images />
        </div>
      </section>
    </>
  );
};

export default Home;
