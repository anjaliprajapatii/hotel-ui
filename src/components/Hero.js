import React from "react";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <h1>Find Your Best Hotel 
          for Deals</h1>
        <p>
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry.
        </p>
      </div>

      <div className="hero-right">
        <div className="search-box">
          {/* Row 1 */}
          <div className="search-row">
            <div className="input-item">
              <i className="fa fa-calendar"></i>
              <span>Jun 10 - 14</span>
            </div>
            <div className="input-item">
              <i className="fa fa-user"></i>
              <span>2 Guests</span>
            </div>
          </div>

          {/* Row 2 */}
          <div className="search-row">
            <div className="input-item location">
              <i className="fa fa-map-marker"></i>
              <span>United States</span>
            </div>
            <button className="search-btn">
              <i className="fa fa-search"></i>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
