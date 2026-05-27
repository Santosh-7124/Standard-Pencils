import React from "react";
import { Link } from "react-router-dom";
import SharedBanner from "../Home/Banner";

function Banner() {
  return (
    <SharedBanner
      className="banner-about"
      title={
        <h1>
          Our Story Is Defined by the <br />
          <span>Brands That Trust Us</span>
        </h1>
      }
      description="What began as a manufacturing vision has evolved into a lasting commitment to helping beauty brands create products with confidence."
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

