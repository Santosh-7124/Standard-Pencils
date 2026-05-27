import React from "react";
import SharedBanner from "../Home/Banner";

function Banner() {
  return (
    <SharedBanner
      className="banner-capabilities"
      title={
        <h1>
          We'd Love to <span>Hear From You</span>
        </h1>
      }
      description="Tell us about your brand, product requirements, and goals, and our team will recommend the right formulation, packaging, and manufacturing 
approach for your project."
      buttons={null}
    />
  );
}

export default Banner;
