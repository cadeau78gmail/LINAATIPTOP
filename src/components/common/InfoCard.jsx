import PropTypes from "prop-types";
import "./InfoCard.scss";
import ImageGrid from "./ImageGrid";

const InfoCard = ({ title, description, images }) => {
  return (
    <>
      <div className="info-card">
        <div className="header">
          <h2 className="info-card__title">{title}</h2>
          <p className="info-card__description">{description}</p>
        </div>
      </div>
      <ImageGrid images={images} />
    </>
  );
};

InfoCard.propTypes = {
  title: PropTypes.string.isRequired,
  images: PropTypes.array.isRequired,
  description: PropTypes.string.isRequired,
};

export default InfoCard;
