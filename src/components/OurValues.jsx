import { FaCheckCircle } from "react-icons/fa";

const OurValues = () => {
  return (
    <section className="our-values">
      <div className="section-header">
        <h2>Our Values</h2>
        {/* <p>We believe in the following core values:</p> */}
      </div>
      <div className="value-list">
        <div className="value-item">
          <FaCheckCircle />
          <h3>Integrity</h3>
          <p>
            We uphold the highest ethical standards in all our business
            practices.
          </p>
        </div>
        <div className="value-item">
          <FaCheckCircle />
          <h3>Innovation</h3>
          <p>
            We constantly strive to improve our products and services through
            innovation.
          </p>
        </div>
        <div className="value-item">
          <FaCheckCircle />
          <h3>Collaboration</h3>
          <p>
            We believe in working together with our customers and partners to
            achieve shared success.
          </p>
        </div>
        <div className="value-item">
          <FaCheckCircle />
          <h3>Diversity and Inclusion</h3>
          <p>
            We celebrate diversity and inclusivity in our workplace and in the
            communities we serve.
          </p>
        </div>
      </div>
    </section>
  );
};

export default OurValues;
