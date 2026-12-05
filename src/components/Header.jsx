import React from "react";
import logo from "../assets/images/logo.png";

const Logo = () => (
  <a className="brand" href="#home" aria-label="MedOn home">
    <img className="brand-logo" src={logo} alt="MedOn Logo" />
  </a>
);

export default function Header({ onBook }) {
  return (
    <header className="site-header page-wrap">
      <Logo />
      <button className="button button-primary header-cta" type="button" onClick={onBook}>
        Book a meeting
      </button>
    </header>
  );
}
