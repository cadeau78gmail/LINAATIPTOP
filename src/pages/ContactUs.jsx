import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhone,
  FaFacebookSquare,
  FaTwitterSquare,
  FaLinkedin,
  FaClock,
} from "react-icons/fa";
import { useForm } from "react-hook-form";
import HeroSection from "../components/HeroSection";
// import "./ContactUs.css";

const ContactUs = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const onSubmit = (data) => console.log(data);

  // const defaultCenter = {
  //   lat: 37.7749,
  //   lng: -122.4194,
  // };

  return (
    <>
      <HeroSection
        title="Contact Us"
        subtitle="We'd love to hear from you at Tip Top Consultancy Group. Our team of experts is here to answer any questions you may have and help you achieve your business goals. Contact us today to schedule a consultation or to learn more about our services. We look forward to working with you!"
        backgroundImage="https://res.cloudinary.com/nrob/image/upload/v1683698682/tip%20top%20consultancy/dtrcyd2vksrlwgb4zzaf.jpg"
      />

      <div className="contact-us-container">
        <div className="contact-us-info">
          <div className="contact-us-section">
            <FaMapMarkerAlt className="contact-us-icon" />
            <p>
              <strong>Address:</strong>
              Kimironko Road. KG 24st Kigali Rwanda
            </p>
          </div>
          <div className="contact-us-section">
            <FaEnvelope className="contact-us-icon" />
            <p>
              <strong>Email:</strong>
              <a href="mailto:info@tiptopconsultancy.com">
                info@tiptopconsultancy.com
              </a>
            </p>
          </div>
          <div className="contact-us-section">
            <FaPhone className="contact-us-icon" />
            <p>
              <strong>Phone:</strong>
              <a href="tel:+11234567890">+250 785-486-343 / +250 788-252-005</a>
            </p>
          </div>
          <div className="contact-us-section">
            <FaClock className="contact-us-icon" />
            <p>
              <strong>Hours:</strong>
              Monday - Friday: 9am - 5pm
            </p>
          </div>
          <div className="contact-us-section">
            <FaFacebookSquare className="contact-us-icon" />
            <p>
              <strong>Facebook:</strong> Tiptop Consultancy
            </p>
          </div>
          <div className="contact-us-section">
            <FaTwitterSquare className="contact-us-icon" />
            <p>
              <strong>Twitter:</strong> @tiptopconsult
            </p>
          </div>
          <div className="contact-us-section">
            <FaLinkedin className="contact-us-icon" />
            <p>
              <strong>LinkedIn:</strong> Tiptop Consultancy
            </p>
          </div>
        </div>

        <div className="contact-us-form-container">
          <h2>Contact Us</h2>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="form-row">
              <input
                type="text"
                placeholder="Name"
                {...register("name", { required: true })}
              />
              {errors.name && (
                <span className="form-error">This field is required</span>
              )}
            </div>
            <div className="form-row">
              <input
                type="email"
                placeholder="Email"
                {...register("email", {
                  required: true,
                  pattern: /^\S+@\S+$/i,
                })}
              />
              {errors.email && errors.email.type === "required" && (
                <span className="form-error">This field is required</span>
              )}
              {errors.email && errors.email.type === "pattern" && (
                <span className="form-error">Invalid email address</span>
              )}
            </div>
            <div className="form-row">
              <textarea
                placeholder="Message"
                {...register("message", { required: true })}
              />
              {errors.message && (
                <span className="form-error">This field is required</span>
              )}
            </div>
            <div className="form-row">
              <button type="submit">Send Message</button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default ContactUs;
