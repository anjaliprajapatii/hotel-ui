import React from 'react';

function Header() {
  return (
    <header className="header">
      {/* Logo section */}
      <div className="logo-section">
       
        <h2 className="logo-text"> <img src="hotelLogo.png" alt="Hotelio Logo" className="logo-img" />  Hotelio</h2>
      </div>

      {/* Navigation links */}
      <nav className="nav-links">
        <a href="#">Booking</a>
        <a href="#">Facilities</a>
        <a href="#">About Us</a>
        <a href="#">Location</a>
        <a href="#">Contact</a>
      </nav>

      {/* Sign-in button */}
      <button className="signin-btn">Sign In</button>
    </header>
  );
}

export default Header;
