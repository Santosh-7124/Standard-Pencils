import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Image1 from "../../assets/Products/Image1.png";
import Image2 from "../../assets/Products/Image2.png";
import Image3 from "../../assets/Products/Image3.png";
import Image4 from "../../assets/Products/Image4.png";
import Image5 from "../../assets/Products/Image5.png";
import Image6 from "../../assets/Products/Image6.png";
import Image7 from "../../assets/Products/Image7.png";
import Image8 from "../../assets/Products/Image8.png";
import Image9 from "../../assets/Products/Image9.png";
import Image10 from "../../assets/Products/Image10.png";
import Image11 from "../../assets/Products/Image11.png";
import Image12 from "../../assets/Products/Image12.png";
import Image13 from "../../assets/Products/Image13.png";
import Image14 from "../../assets/Products/Image14.png";
import Image15 from "../../assets/Products/Image15.png";
import Image16 from "../../assets/Products/Image16.png";
import Image17 from "../../assets/Products/Image17.png";
import Image18 from "../../assets/Products/Image18.png";
import Image19 from "../../assets/Products/Image19.png";
import Image20 from "../../assets/Products/Image20.png";
import Image21 from "../../assets/Products/Image21.png";

const ALL_CATEGORY = "All";
const categoryPills = [ALL_CATEGORY, "Eyes", "Lips", "Face", "Nails", "Hair"];

const products = [
  {
    category: "Eyes",
    title: "Classic Kohl / Kajal",
    description:
      "Traditional soft-core eyeliner. Smudgeable, blendable.",
    technicalSpec: "Slim Pencil",
    shadeRange: "1-3",
    image: Image1,
    imageAlt: "Classic Kohl Kajal pencil",
  },
  {
    category: "Eyes",
    title: "Gel Eyeliner",
    description:"Waterproof gel-based eyeliner. Airtight, long-wear.",
    technicalSpec: "Slim Pencil",
    shadeRange: "10-20",
    image: Image2,
    imageAlt: "Classic Gel Eyeliner pencil",
  },
  {
    category: "Eyes",
    title: "Eyebrow Definer",
    description:
      "Firm, powdery formula for precise brow definition. Matte finish, no shine.",
    technicalSpec: "Slim Pencil",
    shadeRange: "5-8",
    image: Image3,
    imageAlt: "Classic Eyebrow Definer pencil",
  },
  {
    category: "Eyes",
    title: "Classic Mascara (Voluminizing)",
    description:
      "Thick bristle brush, creamy formula for volume.",
    technicalSpec: "Liquid Bottle",
    shadeRange: "1-2",
    image: Image4,
    imageAlt: "Classic Mascara (Voluminizing) bottle",
  },
  {
    category: "Eyes",
    title: "Mascara (Lengthening)",
    description:
      "Fiber-rich formula, silicone comb for separation.",
    technicalSpec: "Liquid Bottle",
    shadeRange: "1-2",
    image: Image5,
    imageAlt: "Mascara (Lengthening) bottle",
  },
  {
    category: "Eyes",
    title: "Liquid Eyeliner (Dip)",
    description:
      "Ink-well pot with felt/brush tip. High precision.",
    technicalSpec: "Liquid Vial",
    shadeRange: "4-6",
    image: Image6,
    imageAlt: "Liquid eyeliner dip product",
  },
  {
    category: "Eyes",
    title: "Brow Gel/Mascara",
    description:
      "Tinted or clear gel to set brow hairs.",
    technicalSpec: "Liquid Bottle",
    shadeRange: "3-5",
    image: Image7,
    imageAlt: "Liquid eyeliner dip product",
  },
  {
    category: "Eyes",
    title: "Jumbo Eyeshadow Stick",
    description:
      "Creamy, highly pigmented eyeshadow crayon.",
    technicalSpec: "Jumbo Pencil",
    shadeRange: "15-25",
    image: Image8,
    imageAlt: "Jumbo eyeshadow stick product",
  },
  {
    category: "Lips",
    title: "Precision Lip Liner",
    description:
      "Slim, firm formula for definition. Anti-feathering.",
    technicalSpec: "Slim Pencil",
    shadeRange: "15-30",
    image: Image10,
    imageAlt: "Precision lip liner product",
  },
  {
    category: "Lips",
    title: "Liquid Lipstick",
    description:
      "Matte liquid formula. Long-wear, drying.",
    technicalSpec: "Liquid bottle",
    shadeRange: "20+",
    image: Image11,
    imageAlt: "Liquid lipstick product",
  },
  {
    category: "Lips",
    title: "Lip Gloss/Oil",
    description:
      "High shine, non-sticky. Vitamin E enriched.",
    technicalSpec: "Liquid Bottle",
    shadeRange: "10-15",
    image: Image12,
    imageAlt: "Liquid lip color product",
  },
  {
    category: "Lips",
    title: "Matte Lip Crayon",
    description:
      "Jumbo lipstick-like pencil. Full coverage matte.",
    technicalSpec: "Jumbo Pencil",
    shadeRange: "12-20",
    image: Image13,
    imageAlt: "Matte lip crayon product",
  },
  {
    category: "Lips",
    title: "Lip Primer/ Eraser",
    description:
      "Clear/Translucent wax base. Extends wear.",
    technicalSpec: "Slim Pencil",
    shadeRange: "1",
    image: Image14,
    imageAlt: "Lip primer/ eraser product",
  },
  {
    category: "Face",
    title: "Liquid Concealer",
    description:
      "High coverage liquid. Large doe-foot applicator.",
    technicalSpec: "Liquid Bottle",
    shadeRange: "10-15",
    image: Image15,
    imageAlt: "Liquid concealer product",
  },
  {
    category: "Face",
    title: "Contour Stick",
    description:
      "Cream-to-powder sculpting. Blendable dark tones.",
    technicalSpec: "Jumbo Pencil",
    shadeRange: "3-4",
    image: Image16,
    imageAlt: "Contour stick product",
  },
  {
    category: "Face",
    title: "Liquid Highlighter",
    description:
      "Fluid strobe cream. Dropper or wand applicator.",
    technicalSpec: "Liquid Vial",
    shadeRange: "3-5",
    image: Image17,
    imageAlt: "Liquid highlighter product",
  },
  {
    category: "Face",
    title: "Color Corrector",
    description:
      "Targeted correction tones. Creamy blendable.",
    technicalSpec: "Medium Pencil",
    shadeRange: "3-5",
    image: Image18,
    imageAlt: "Color corrector product",
  },
  {
    category: "Face",
    title: "Spot Concealer",
    description:
      "Creamy, high-coverage stick for blemishes.",
    technicalSpec: "Medium Pencil",
    shadeRange: "6-10",
    image: Image19,
    imageAlt: "Spot concealer product",
  },
  
  {
    category: "Nails",
    title: "Nail Whitener",
    description:
      "Hard, chalky white core for under-nail tips.",
    technicalSpec: "Slim Pencil",
    shadeRange: "1",
    image: Image20,
    imageAlt: "Nail whitener product",
  },
  {
    category: "Hair",
    title: "Root Touch-Up Stick",
    description:
      "Waxy, pigmented formula to cover gray roots.",
    technicalSpec: "Jumbo Pencil",
    shadeRange: "4",
    image: Image21,
    imageAlt: "Root touch up stick product",
  },
  
  
];

function Categories() {
  const [activeCategory, setActiveCategory] = useState(categoryPills[0]);

  const filteredProducts = useMemo(
    () =>
      activeCategory === ALL_CATEGORY
        ? products
        : products.filter((product) => product.category === activeCategory),
    [activeCategory],
  );

  return (
    <section className="template product-categories" id="product-categories">
      <div className="template-heading">
        <h2>
          Our Product
          <br />
          <span> Categories </span> <br />
        </h2>
        <p>
          Versatile eye, lip, and face formats developed for high performance,
          consistent quality, and seamless brand integration.
        </p>
      </div>
      <div className="product-categories-pills" aria-label="Product categories">
        {categoryPills.map((pill) => (
          <button
            key={pill}
            type="button"
            className={`product-categories-pill ${
              activeCategory === pill ? "is-active" : ""
            }`}
            onClick={() => setActiveCategory(pill)}
            aria-pressed={activeCategory === pill}
          >
            {pill}
          </button>
        ))}
      </div>
      <div className="product-categories-list">
        {filteredProducts.map((product, index) => (
          <article
            key={product.title}
            className={`product-category-row ${
              index % 2 === 1 ? "is-reversed" : ""
            }`}
          >
            <div className="product-category-visual image-zoom-frame">
              <img
                src={product.image}
                alt={product.imageAlt}
                className="image-zoom-target"
              />
            </div>
            <div className="product-category-content">
              <div className="product-category-copy">
                <h3>{product.title}</h3>
                <p>{product.description}</p>
              </div>
              <div className="product-category-specs">
                <div className="product-category-spec-row">
                  <span>Technical Specs</span>
                  <strong>{product.technicalSpec}</strong>
                </div>
                <div className="product-category-spec-row">
                  <span>Shade Range</span>
                  <strong>{product.shadeRange}</strong>
                </div>
              </div>
              <Link to="/contact" className="product-category-button">
                <span>Enquire Now</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                >
                  <path
                    d="M7.5 15L12.5 10L7.5 5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Categories;
