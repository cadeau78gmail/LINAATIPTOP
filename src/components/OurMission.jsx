import { FaCheckCircle } from "react-icons/fa";

const OurMission = () => {
  return (
    <section className="our-mission">
      <div className="section-header">
        <h2>Our Mission</h2>
        <p>
          We strive to make the world a better place through our products and
          services.
        </p>
      </div>
      <div className="mission-list">
        <div className="mission-item">
          <FaCheckCircle />
          <p>
            We are dedicated to providing high-quality, sustainable products
            that improve people's lives.
          </p>
        </div>
        <div className="mission-item">
          <FaCheckCircle />
          <p>
            We believe in being transparent and honest in all our business
            practices.
          </p>
        </div>
        <div className="mission-item">
          <FaCheckCircle />
          <p>
            We are committed to reducing our environmental impact and promoting
            sustainability.
          </p>
        </div>
      </div>
    </section>
  );
};

export default OurMission;
