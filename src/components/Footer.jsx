import React from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import logo from "../assets/images/logo.png";

export default function Footer() {
  return (
    <footer className="site-footer page-wrap">
      <div className="footer-brand">
        <a className="brand" href="#home" aria-label="MedOn home">
          <img className="brand-logo" src={logo} alt="MedOn Logo" />
        </a>
        <small>© MedOn. All rights reserved.</small>
      </div>
      <div className="social-links" aria-label="Social media">
        <a href="https://www.facebook.com/" aria-label="Facebook">
          <FaFacebookF aria-hidden="true" />
        </a>
        <a href="https://www.instagram.com/" aria-label="Instagram">
          <FaInstagram aria-hidden="true" />
        </a>
        <a href="https://www.linkedin.com/" aria-label="LinkedIn">
          <FaLinkedinIn aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
