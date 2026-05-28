import React from "react";
import Marquee from "./Home/Marquee";
import Para from "./Home/Para";
import Categories from "./Products/Categories";
import Capabilities from "./Home/Capabilities";
import Packaging from "./Home/Packaging";
import Testimony from "./Home/Testimony";
import Questions from "./Capabilities/Questions";
import Banner from "./Products/Banner";
import Partner from "./Home/Partner";
import { ProductsPageStructuredData } from "../structured-data/index.jsx";

function Product() {
  return (
    <>
      <ProductsPageStructuredData />
      <Banner />
      <Marquee />
      <Para
        line1="Standard Pencil is a story of staying relevant, generation after generation."
        line2="By honouring our roots while continuously reinventing what beauty manufacturing can become."
        body="What began as a focused manufacturing vision has grown into a trusted partner for brands navigating an ever-evolving beauty industry. Through continuous innovation, stronger compliance systems, deeper product research, and an uncompromising belief in quality, we continue building products that help brands stay ahead, adapt faster, and create lasting impact in the market."
      />
      <Categories />
      <Capabilities />
      <Packaging />
      <Testimony />
      <Questions />
      <Partner showCTA={false} />
    </>
  );
}

export default Product;
