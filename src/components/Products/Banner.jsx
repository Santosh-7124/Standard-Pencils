import React from "react";
import { Link } from "react-router-dom";
import SharedBanner from "../Home/Banner";

function Banner() {
  return (
    <SharedBanner
      className="banner-product"
      title={
        <h1>
          A Legacy of Pure OEM Cosmetic
          <br />
          Pencil Manufacturing
          <br />
          <span>Since 1984</span>
        </h1>
      }
      description="Partner with a leading OEM manufacturer offering custom formulation, premium wood and plastic cosmetic pencils, and complete design-to-delivery support."
      buttons={
        <>
          <Link to="/contact" className="secondary-button">
            <p>Let’s Start a Project</p>
          </Link>
          <a href="#product-categories" className="primary-button">
            <p>Our Products</p>
          </a>
        </>
      }
    />
  );
}

export default Banner;
