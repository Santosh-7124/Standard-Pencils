import React from "react";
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
      buttons={null}
    />
  );
}

export default Banner;

