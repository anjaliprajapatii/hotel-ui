import React from "react";


const Footer = () => {
  return (
    <footer className="footer-container">
      {/* Subscribe Section */}
      <div className="subscribe-section">
        <div className="subscribe-text">
          <h2>Subscribe for our mailing list to get latest updates and offers</h2>
          <p>
            Lorem ipsum is simply dummy text of the printing and typesetting industry.
          </p>
          <p>
            Lorem
            Ipsum has been the industry's
          </p>
          <form className="subscribe-form" onSubmit={e => e.preventDefault()}>
            <input
              type="email"
              placeholder="Enter your email"
              aria-label="Email"
              required
            />
            <button type="submit">Subscribe</button>
          </form>
        </div>
        <div className="subscribe-image">
          <img
            src="footerImage.png"
            alt="Man pointing"
          />
        </div>
      </div>

      {/* Links Section */}
      <div className="footer-links">
        {/* Logo and description */}
        <div className="footer-column footer-logo-col">
          <img
            src="footerlogo.png"
            alt="Logo"
            className="footer-logo"
          />
          <p>
            Lorem ipsum is simply dummy text of the printing and typesetting industry.
          </p>
          <div className="social-icons">
            <a href="#!" aria-label="Facebook" className="social-icon facebook" />
            <a href="#!" aria-label="Instagram" className="social-icon instagram" />
            <a href="#!" aria-label="LinkedIn" className="social-icon linkedin" />
          </div>
        </div>

        {/* Navigation Links */}
        <div className="footer-column">
          <h4>Home</h4>
          <ul>
            <li><a href="#!">Booking</a></li>
            <li><a href="#!">Facilities</a></li>
            <li><a href="#!">Location</a></li>
            <li><a href="#!">Contact</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Help</h4>
          <ul>
            <li><a href="#!">About Us</a></li>
            <li><a href="#!">Help Center</a></li>
            <li><a href="#!">Privacy Policy</a></li>
            <li><a href="#!">FAQ's</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Get the app</h4>
          <ul>
            <li>iOS app</li>
            <li>Android app</li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
