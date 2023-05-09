// import React from "react";
import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";
import "./Footer.scss";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="container">
          <div className="footer__content">
            <div className="footer__item">
              <div className="footer__logo">
                <img src="/logo.jpeg" alt="Tip Top Consultancy Group" />
              </div>
              <p className="footer__text">
                Tip Top Consultancy Group offers professional consulting
                services to businesses of all sizes. Our team of experts has
                extensive experience helping companies improve their operations
                and increase their profitability.
              </p>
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
                  <a href="/about">About Us</a>
                </li>
                <li>
                  <a href="/contact">Contact Us</a>
                </li>
              </ul>
            </div>
            <div className="footer__item">
              <h3 className="footer__title">Contact Us</h3>
              <ul className="footer__list">
                <li>
                  <span>Address:</span> 123 Main Street, Suite 200, New York, NY
                  10001
                </li>
                <li>
                  <span>Phone:</span> +1 (555) 123-4567
                </li>
                <li>
                  <span>Email:</span> info@tiptopconsultancy.com
                </li>
              </ul>
            </div>
            <div className="footer__item">
              <h3 className="footer__title">Follow Us</h3>
              <ul className="footer__social-media">
                <li>
                  <a href="#">
                    <FaFacebook />
                  </a>
                </li>
                <li>
                  <a href="#">
                    <FaTwitter />
                  </a>
                </li>
                <li>
                  <a href="#">
                    <FaInstagram />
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
                © 2023 Tip Top Consultancy Group. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
