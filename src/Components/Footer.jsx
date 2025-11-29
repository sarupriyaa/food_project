import React from "react";
import { FaFacebook, FaInstagram, FaWhatsapp, FaYoutube } from "react-icons/fa";
import { Link } from "react-router-dom";
// import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
        <div className="footer1">
        <div className="footer-head">
        <h2 className="logo">
                  <Link to="/">🍳 RecipeBook</Link>
                </h2>
          <p>The simple meal planning website</p>
          </div>
         <div className="footer-links">
            <h3>Our Content</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to='/recipes'>Recipes</Link>
          <a
            href="/contact"
            target="_blank"
            rel="noopener noreferrer"
          > Contact</a>
        </div>
        <div className="social">
            <h3>Social</h3>
            <a href="https://www.facebook.com/" className="facebook"><FaFacebook /></a>
            <a href="https://www.instagram.com/" className="instagram"><FaInstagram /></a>
            <a href="https://www.whatsapp.com/?lang=en"  className="whatsapp"><FaWhatsapp/></a>
            <a href="https://www.youtube.com/" className="youtube"><FaYoutube /></a>
        </div>
        </div>
        <div className="footer2">
      <div className="footer-content">
        <p>© 2025 RecipeBook. All rights reserved.</p>

             </div>
             </div>
    </footer>
  );
}

export default Footer;
