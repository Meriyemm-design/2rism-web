import React from "react";
import img from "../Assets/images/logo_black.webp";
import Fb from "../Assets/images/fb.webp";
import X from "../Assets/images/x.webp";
import instagram from "../Assets/images/insta.webp";

const Footer = () => {
  return (
    <footer className="d-flex footer">
      <div className="footer-column">
        <div className="footer-brand">
          <img src={img} alt="Logo" width="80" height="40" className="custom-logo" />
        </div>
        <p className="footer-description">
          We always make our customers happy by providing as many choices as
          possible
        </p>
        <div className="footer-social-icons">
          <i className="ri-facebook-circle-fill"></i>
          <i className="ri-twitter-fill"></i>
          <i className="ri-instagram-fill"></i>
        </div>
      </div>

      <div className="footer-column">
        <div className="footer-title">About</div>
        <div className="footer-links">
          <a href="#">About Us</a>
          <a href="#">Features</a>
          <a href="#">News</a>
          <a href="#">Menu</a>
        </div>
      </div>

      <div className="footer-column">
        <div className="footer-title">Company</div>
        <div className="footer-links">
          <a href="#">Why 2rism</a>
          <a href="#">Partner With Us</a>
          <a href="#">FAQ</a>
          <a href="#">Blog</a>
        </div>
      </div>

      <div className="footer-column">
        <div className="footer-title">Support</div>
        <div className="footer-links">
          <a href="#">Account</a>
          <a href="#">Support Center</a>
          <a href="#">Feedback</a>
          <a href="#">Contact Us</a>
        </div>
      </div>

      <div className="footer-column footer-subscribe">
        <div className="footer-title">
          Subscribe on our destination review newsletters
        </div>
        <div className="subscribe-box">
          <div className="input__field">
            <i className="ri-mail-line"></i>
            <input type="email" placeholder="johndoe@gmail.com" />
          </div>
          <button className="subcrib-bttn">
            <i className="ri-arrow-right-fill"></i>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
