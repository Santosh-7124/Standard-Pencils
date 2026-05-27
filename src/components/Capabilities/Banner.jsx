import React from "react";
import { Link } from "react-router-dom";
import SharedBanner from "../Home/Banner";

function Banner() {
  return (
    <SharedBanner
      className="banner-capabilities"
      title={
        <h1>
          Our Capabilities Built Around
          <br />
          <span>Your Brand's Vision</span>
        </h1>
      }
      description="From custom formulation and packaging to compliance and scalable manufacturing, our capabilities are designed to help beauty brands develop, launch, and grow with confidence."
      buttons={
        <>
          <Link to="/contact" className="secondary-button">
            <p>Let’s Start a Project</p>
          </Link>
          <Link to="/capabilities" className="primary-button">
            <p>Our Capabilities</p>
          </Link>
        </>
      }
    />
  );
}

export default Banner;

