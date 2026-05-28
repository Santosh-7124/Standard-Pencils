import React from "react";
import SharedBanner from "../Home/Banner";

function Banner() {
  return (
    <SharedBanner
      className="banner-product"
      title={
        <h1>
          A Legacy of Pure OEM Cosmetic <br className="desktop" />
          Pencil Manufacturing
          <br />
          <span>Since 1984</span>
        </h1>
      }
      description="Partner with a leading OEM manufacturer offering custom formulation, premium wood and plastic cosmetic pencils, and complete design-to-delivery support."
      buttons={null}
    />
  );
}

export default Banner;
