// import React from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";
import "./Footer.scss";
import { IoCall, IoLocationOutline } from "react-icons/io5";
import { GrMail } from "react-icons/gr";
import { BsWhatsapp } from "react-icons/bs";
import { MdLocationOn } from "react-icons/md";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="container">
          <div className="footer__content">
            <div className="footer__item">
              <div className="footer__logo">
                <img
                  src="https://res.cloudinary.com/nrob/image/upload/v1683647458/tip%20top%20consultancy/kq5ut31yob4ogmskmqkf.jpg"
                  alt="Tip Top Consultancy Group"
                />
              </div>
              {/* <p className="footer__text">
                Tip Top Consultancy offers professional consulting services to
                businesses of all sizes. Our team of experts has extensive
                experience helping companies improve their operations and
                increase their profitability.
              </p> */}
            </div>
            <div className="footer__item">
              <h3 className="footer__title">Quick Links</h3>
              <ul className="footer__list">
                <li>
                  <a href="/">Home</a>
                </li>
                <li>
                  <a href="/services">Services</a>
                </li>
                <li>
                  <a href="/about-us">About Us</a>
                </li>
                <li>
                  <a href="/contact-us">Contact Us</a>
                </li>
              </ul>
            </div>
            <div className="footer__item">
              <h3 className="footer__title">Contact Us</h3>
              <div className="contact-details">
                <ul className="footer__list">
                  <h4>Entebbe, Uganda</h4>
                  <li>
                    <span>
                      <MdLocationOn />
                    </span>{" "}
                    Entebbe road - Katabi, <br /> Opp Air -force Barracks
                  </li>
                  <li>
                    <span>
                      <BsWhatsapp />
                    </span>{" "}
                    +256 706438476 <br /> +250785486343
                  </li>
                  <li>
                    <span>
                      <IoCall />
                    </span>{" "}
                    +256706438476
                  </li>
                  <li>
                    <span>
                      <GrMail />
                    </span>{" "}
                    tiptopconsultancy2@gmail.com
                  </li>
                </ul>
                <ul className="footer__list">
                  <h4>Kigali, Rwanda</h4>
                  <li>
                    <span>
                      <MdLocationOn />
                    </span>{" "}
                    Kimironko Road. <br />
                    Opp REB(NCDC)
                  </li>
                  <li>
                    <span>
                      <BsWhatsapp />
                    </span>{" "}
                    +250785486343 <br /> +256706438476
                  </li>
                  <li>
                    <span>
                      <IoCall />
                    </span>{" "}
                    +250788252005
                  </li>
                  <li>
                    <span>
                      <GrMail />
                    </span>{" "}
                    tiptopconsultancy2@gmail.com
                  </li>
                </ul>
              </div>
            </div>
            <div className="footer__item">
              <h3 className="footer__title">Follow Us</h3>
              <ul className="footer__social-media">
                <li>
                  <a href="https://www.facebook.com/groups/1855516344772249/?ref=share">
                    <FaFacebook />
                  </a>
                </li>
                {/* <li>
                  <a href="#">
                    <FaTwitter />
                  </a>
                </li> */}
                {/* <li>
                  <a href="#">
                    <FaInstagram />
                  </a>
                </li> */}
                <li>
                  <a href="https://www.youtube.com/@tiptopbooks1400">
                    <FaYoutube />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="footer__bottom">
        <div className="container">
          <div className="footer__content">
            <div className="footer__item">
              <p className="footer__copy">
                © {new Date().getFullYear()} Tip Top Consultancy. All rights
                reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
