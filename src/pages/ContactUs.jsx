import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhone,
  FaFacebookSquare,
} from "react-icons/fa";
import { useForm } from "react-hook-form";
import HeroSection from "../components/HeroSection";
import { BsWhatsapp } from "react-icons/bs";
import axios from "axios";
import { Report } from "notiflix";
// import "./ContactUs.css";

const ContactUs = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const onSubmit = async (data) => {
    try {
      const response = await axios.post(
        "https://tiptopapi.onrender.com/contact",
        data
      );
      Report.success(
        "Message Sent Successfully",
        "Thank you for contacting Tip Top Consultancy. We have received your message and will get back to you shortly.",
        "Okay"
      );
      reset();
      // Handle success
    } catch (error) {
      // Handle error
      console.log(error.response);
    }
  };

  // const defaultCenter = {
  //   lat: 37.7749,
  //   lng: -122.4194,
  // };

  return (
    <>
      <HeroSection
        title="Contact Us"
        subtitle="We'd love to hear from you at Tip Top Consultancy. Our team of experts is here to answer any question you may have and help you to achieve your business goals. Contact us today to schedule a consultation for more about our services. We look forward to corporate with you."
        backgroundImage="https://res.cloudinary.com/nrob/image/upload/v1683698682/tip%20top%20consultancy/dtrcyd2vksrlwgb4zzaf.jpg"
      />

      <div className="contact-us-container">
        <div className="contact-us-form-container">
          <h2>Get in Touch</h2>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="form-row">
              <input
                type="text"
                placeholder="Name"
                {...register("name", { required: true })}
              />
              {errors.name && (
                <span className="form-error">Name is required</span>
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
                <span className="form-error">Email is required</span>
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
                <span className="form-error">Message is required</span>
              )}
            </div>
            <div className="form-row">
              <button type="submit">Send Message</button>
            </div>
          </form>
        </div>

        <div className="contact-us-info">
          <div className="details">
            <div className="contact1">
              <div>
                <strong>Entebbe, Uganda</strong>
              </div>
              <div className="contact-us-section">
                <FaMapMarkerAlt className="contact-us-icon" />
                <p>
                  {" "}
                  Entebbe road - Katabi, <br /> Opp Air -force Barracks
                </p>
              </div>
              <div className="contact-us-section">
                <FaEnvelope className="contact-us-icon" />
                <p>
                  <a href="mailto:tiptopconsultancy2@gmail.com">
                    tiptopconsultancy2@gmail.com
                  </a>
                </p>
              </div>
              <div className="contact-us-section">
                <BsWhatsapp className="contact-us-icon" />
                <p>
                  <a href="tel:+256706438476">
                    {" "}
                    +256706438476
                    <br /> +250785486343
                  </a>
                </p>
              </div>
              <div className="contact-us-section">
                <FaPhone className="contact-us-icon" />
                <p>
                  <a href="tel:+256706438476"> +256706438476</a>
                </p>
              </div>
              {/* <div className="contact-us-section">
            <FaClock className="contact-us-icon" />
            <p>Monday - Friday: 9am - 5pm</p>
          </div> */}
              <div className="contact-us-section">
                <FaFacebookSquare className="contact-us-icon" />
                <p>TIP TOP BOOK SUPPLIERS LTD</p>
              </div>
            </div>
            <div className="contact1">
              <div>
                <strong>Kigali, Rwanda</strong>
              </div>
              <div className="contact-us-section">
                <FaMapMarkerAlt className="contact-us-icon" />
                <p>
                  {" "}
                  Kimironko Road. <br />
                  Opp REB(NCDC)
                </p>
              </div>
              <div className="contact-us-section">
                <FaEnvelope className="contact-us-icon" />
                <p>
                  <a href="mailto:tiptopconsultancy2@gmail.com">
                    tiptopconsultancy2@gmail.com
                  </a>
                </p>
              </div>
              <div className="contact-us-section">
                <BsWhatsapp className="contact-us-icon" />
                <p>
                  <a href="tel:+250785486343">
                    {" "}
                    +250785486343 <br /> +256706438476
                  </a>
                </p>
              </div>
              <div className="contact-us-section">
                <FaPhone className="contact-us-icon" />
                <p>
                  <a href="tel:+250788252005">+250788252005</a>
                </p>
              </div>
              {/* <div className="contact-us-section">
            <FaClock className="contact-us-icon" />
            <p>Monday - Friday: 9am - 5pm</p>
          </div> */}
            </div>
            {/* <div className="contact-us-section">
            <FaTwitterSquare className="contact-us-icon" />
            <p>@tiptopconsult</p>
          </div> */}
            {/* <div className="contact-us-section">
            <FaLinkedin className="contact-us-icon" />
            <p>Tiptop Consultancy</p>
          </div> */}
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactUs;
