import PropTypes from "prop-types";

const HeroSection = ({ title, subtitle, backgroundImage }) => {
  return (
    <div
      className="hero-section"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="hero-section-content">
        <h1 className="hero-section-title">{title}</h1>
        <p className="hero-section-subtitle">{subtitle}</p>
      </div>
    </div>
  );
};

HeroSection.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string.isRequired,
  backgroundImage: PropTypes.string.isRequired,
};
export default HeroSection;
