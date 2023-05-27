import CompanyHistory from "../components/OurHistory";
import HeroSection from "../components/HeroSection";
import Introduction from "../components/Introduction";
import OurMission from "../components/OurMission";
import OurValues from "../components/OurValues";
import Team from "../components/Team";

const AboutUs = () => {
  return (
    <div>
      <HeroSection
        title="About Us"
        subtitle="At Tip Top Consultancy Group, we are passionate about helping businesses achieve their goals. Our team of experts has years of experience in consulting and we are committed to providing customized solutions that meet our clients' unique needs. We believe that by working together, we can create a brighter future for businesses of all sizes. Contact us today to learn more about how we can help your business succeed."
        backgroundImage="https://res.cloudinary.com/nrob/image/upload/v1683698682/tip%20top%20consultancy/fr70ie1tparva35opik8.jpg"
      />
      {/* <Introduction /> */}
      <CompanyHistory />
      {/* <OurMission /> */}
      
      <OurValues />
      {/* <Team /> */}
    </div>
  );
};

export default AboutUs;
