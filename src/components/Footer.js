import React from "react";
import "./allcss.css";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="card text-center bg-dark mt-auto">

      <div className="card-header fs-3">
        <h4 className="text-center text-white"></h4>
      </div>

          <div className="card-body d-flex justify-content-center gap-4 mx-3">
        <Link to="/dashboard" className="text-white text-decoration-none">Dashboard</Link>
        <Link to="/profile " className="text-white text-decoration-none">Profile Page</Link>
        <Link to="/addmovie" className="text-white text-decoration-none">Add Movie</Link>
        <Link to="/" className="text-white text-decoration-none">Login</Link>
        <Link to="/changepassword" className="text-white text-decoration-none">Change Password</Link>
      </div>

      <div className="card-footer text-white">
        © 2025 | Developed By: <strong>Manish Kumar</strong>
      </div>
    </footer>
  );
};

export default Footer;
