import CompanyHistory from "../components/OurHistory";
import HeroSection from "../components/HeroSection";
import Introduction from "../components/Introduction";
import OurMission from "../components/OurMission";
import OurValues from "../components/OurValues";
import Team from "../components/Team";
import OurPartners from "../components/OurPartners";

const AboutUs = () => {
  return (
    <div>
      <HeroSection
        title="About Us"
        subtitle="At Tip Top, we offer educational products and services to help
          children to develop their emotional habits, creativity, and growth.
          Our exciting child-friendly workbooks, readers, toys, and other
          education consultancy services are designed to provide unparalleled
          learning outcomes and experiences to children including their
          families."
        backgroundImage="https://res.cloudinary.com/nrob/image/upload/v1683698682/tip%20top%20consultancy/fr70ie1tparva35opik8.jpg"
      />
      {/* <Introduction /> */}
      <CompanyHistory />
      {/* <OurMission /> */}

      <OurValues />
      {/* <OurPartners /> */}
      {/* <Team /> */}
    </div>
  );
};

export default AboutUs;
