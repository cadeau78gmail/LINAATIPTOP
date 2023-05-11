import React from "react";
import HeroSection from "../components/HeroSection";
import OurServices from "../components/OurService";
import OurProducts from "../components/OurProduct";

const Services = () => {
  return (
    <div>
      <HeroSection
        title="Services"
        subtitle="At Tip Top, we are dedicated to delivering top-notch service and support to our clients. We are committed to providing the best possible customer experience, and we strive to build long-term relationships with our clients based on trust, integrity, and mutual respect."
        backgroundImage="https://res.cloudinary.com/nrob/image/upload/v1683698682/tip%20top%20consultancy/fr70ie1tparva35opik8.jpg"
      />
      <OurServices />
      <OurProducts />
    </div>
  );
};

export default Services;
