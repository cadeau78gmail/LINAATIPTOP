import HeroSection from "../components/HeroSection";
import TipTopImageGallery from "../components/TipTopImageGallery";

const Resources = () => {
  return (
    <div>
      <HeroSection
        title="Gallery"
        subtitle="The Tip Top gallery page showcases a collection of stunning images that highlight the diverse range of services and products we offer. From educational materials to outdoor play equipment, our images capture the quality and attention to detail that sets us apart. Browse through the gallery and discover how Tip Top can help you provide the best for your children."
        backgroundImage="https://res.cloudinary.com/nrob/image/upload/v1683698682/tip%20top%20consultancy/fr70ie1tparva35opik8.jpg"
      />

      <TipTopImageGallery />
    </div>
  );
};

export default Resources;
