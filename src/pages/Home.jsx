import About from "../components/AboutUs";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Testimonials from "../components/Testimony";

const Home = () => {
  return (
    <div>
      <Hero />
      <Services />
      <About />
      {/* <Testimonials /> */}
    </div>
  );
};

export default Home;
