import React from "react";

function HeroImage() {
  return (
    <div className="hotel-images">
      <div className="main-image-container">
        <img
          src="hotelHero.jpeg"
          alt="Wagstaffe NSW, Australia"
          className="main-image"
          
        />
        <div className="image-caption">Wagstaffe NSW, Australia</div>
      </div>
      <div className="side-images">
        <img
          src="hotelHero2.jpg"
          alt="Pool Area"
          className="side-image"
        />
        <img
          src="hotelHero3.jpg"
          alt="Room Interior"
          className="side-image"
        />
      </div>
    </div>
  );
}

export default HeroImage;
