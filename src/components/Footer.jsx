import React from "react";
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
        <a href="https://www.facebook.com/" aria-label="Facebook">f</a>
        <a href="https://www.instagram.com/" aria-label="Instagram">◎</a>
        <a href="https://www.linkedin.com/" aria-label="LinkedIn">in</a>
      </div>
    </footer>
  );
}
