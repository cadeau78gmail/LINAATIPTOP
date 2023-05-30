import React, { useState } from "react";
import PropTypes from "prop-types";
import { motion } from "framer-motion";
import "./ImageGrid.scss";
import { FaCross, FaTimes } from "react-icons/fa";
import { LazyLoadImage } from "react-lazy-load-image-component";

const ImageGrid = ({ images }) => {
  const [selectedImage, setSelectedImage] = useState(null);

  const openModal = (src) => {
    setSelectedImage(src);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <div className="image-grid">
      <div className="image-grid__container">
        {images.map((image, index) => {
          const { src, alt } = image;
          return (
            <div
              key={index}
              className="image-grid__item"
              onClick={() => openModal(src)}
            >
              <LazyLoadImage
                alt={image.alt}
                height={image.height}
                src={image.src} // use normal <img> attributes as props
                width={image.width}
              />{" "}
              <div className="image-grid__image">
                {/* <LazyLoadImage
                  alt={alt}
                  src={src}
                  className="image-grid__image"
                  effect="blur" // use normal <img> attributes as props
                /> */}
              </div>
              <img src={src} alt={alt} className="image-grid__image" />
            </div>
          );
        })}
      </div>

      {selectedImage && (
        <motion.div
          className="modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="modal__content">
            <img src={selectedImage} alt="Selected" className="modal__image" />
            <button className="modal__close" onClick={closeModal}>
              <FaTimes />
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

ImageGrid.propTypes = {
  images: PropTypes.arrayOf(
    PropTypes.shape({
      src: PropTypes.string.isRequired,
      alt: PropTypes.string.isRequired,
    })
  ).isRequired,
};

export default ImageGrid;
