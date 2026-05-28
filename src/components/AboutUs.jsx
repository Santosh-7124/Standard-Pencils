import React from "react";
import Marquee from "./Home/Marquee";
import Choose from "./Home/Choose";
import Para from "./Home/Para";
import About from "./Home/About";
import Categories from "./About/Categories";
import Capabilities from "./Home/Capabilities";
import Manufacturing from "./Home/Manufacturing";
import Testimony from "./Home/Testimony";
import Partner from "./Home/Partner";
import Gallery from "./Home/Gallery";
import ManufacturingLegacy from "./About/ManufacturingLegacy";
import Banner from "./About/Banner";
import { AboutPageStructuredData } from "../structured-data/index.jsx";

function AboutUs() {
  return (
    <>
      <AboutPageStructuredData />
      <Banner />
      <Marquee />
      <Choose />
      <Para
        line1="Standard Pencil is a story of staying relevant, generation after generation."
        line2="By honouring our roots while continuously reinventing what beauty manufacturing can become."
        body="What began as a focused manufacturing vision has grown into a trusted partner for brands navigating an ever-evolving beauty industry. Through continuous innovation, stronger compliance systems, deeper product research, and an uncompromising belief in quality, we continue building products that help brands stay ahead, adapt faster, and create lasting impact in the market."
      />
      <ManufacturingLegacy />
      <About />
      <Categories />
      <Capabilities />
      <Gallery
        cardDesc="Products That Power Beauty Brands"
        cardLabel="OEM Manufacturing"
        titleLine1="Our Manufacturing"
        titleLine2="Capabilities"
        description="Combining technical expertise, process control, and product innovation to bring high-performing cosmetic products to market."
      />
      <Manufacturing />
      <Testimony />
      <Partner showCTA={false} />
    </>
  );
}

export default AboutUs;
