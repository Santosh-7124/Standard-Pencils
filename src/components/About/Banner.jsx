import React from "react";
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
      buttons={null}
    />
  );
}

export default Banner;

