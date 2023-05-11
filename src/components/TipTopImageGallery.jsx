// import React from "react";
import ImageGallery from "react-image-gallery";
import "react-image-gallery/styles/css/image-gallery.css";

const images = [
  {
    original:
      "https://res.cloudinary.com/nrob/image/upload/v1683698683/tip%20top%20consultancy/jstedsvd0qnfgjcjalpu.jpg",

    thumbnail:
      "https://res.cloudinary.com/nrob/image/upload/v1683698683/tip%20top%20consultancy/jstedsvd0qnfgjcjalpu.jpg",

    description: "First Image",
  },
  {
    original:
      "https://res.cloudinary.com/nrob/image/upload/v1683698682/tip%20top%20consultancy/dtrcyd2vksrlwgb4zzaf.jpg",
    thumbnail:
      "https://res.cloudinary.com/nrob/image/upload/v1683698682/tip%20top%20consultancy/dtrcyd2vksrlwgb4zzaf.jpg",
    description: "Second Image",
  },
  {
    original:
      "https://res.cloudinary.com/nrob/image/upload/v1683698682/tip%20top%20consultancy/fr70ie1tparva35opik8.jpg",
    thumbnail:
      "https://res.cloudinary.com/nrob/image/upload/v1683698682/tip%20top%20consultancy/fr70ie1tparva35opik8.jpg",
    description: "Third Image",
  },
];

const TipTopImageGallery = () => {
  return (
    <div className="gallery">
      <ImageGallery items={images} />
    </div>
  );
};

export default TipTopImageGallery;
