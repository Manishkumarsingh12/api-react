import React from "react";
import "./allcss.css";

const Footer = () => {
  return (
    <footer className="card text-center bg-dark mt-auto">

      <div className="card-header fs-3">
        <h4 className="text-center text-white"></h4>
      </div>

      <div className="card-body d-flex justify-content-center gap-4">
        <a href="/" className="text-white text-decoration-none">Home</a>
        <a href="/about" className="text-white text-decoration-none">About</a>
        <a href="/contact" className="text-white text-decoration-none">Contact</a>
        <a href="/login" className="text-white text-decoration-none">Login</a>
        <a href="/register" className="text-white text-decoration-none">Register</a>
      </div>

      <div className="card-footer text-white">
        © 2025 | Developed By: <strong>Manish Kumar</strong>
      </div>
    </footer>
  );
};

export default Footer;
