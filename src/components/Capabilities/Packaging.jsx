import React, { useRef, useState } from "react";
import Image1 from "../../assets/Packaging/Image 1.png";
import Image2 from "../../assets/Packaging/Image2.png";
import Image3 from "../../assets/Packaging/Image3.png";
import Image4 from "../../assets/Packaging/Image4.png";
import Image5 from "../../assets/Packaging/Image5.png";
import Image6 from "../../assets/Packaging/Image6.png";
import Image7 from "../../assets/Packaging/Image7.png";
import Image8 from "../../assets/Packaging/Image8.png";
import Image9 from "../../assets/Packaging/Image9.png";
import Image10 from "../../assets/Packaging/Image10.png";

const packagingSlides = [
  {
    id: "mono-carton",
    eyebrow: "Mono Carton",
    title: "Paperboard folding carton",
    description:
      "Most common retail pack for color cosmetics; supports full-surface printing, coatings, and premium finishes.",
    image: Image1,
    typicalUse:
      "Pencils (eye, lip, face), liquid eyeliner, mascara, liquid lipstick, lip oil, concealer, liquid highlighter",
    variants: [
      "Straight tuck end (STE)",
      "Mascara",
      "Liquid Eyeliner",
      "Concealer",
      "Liquid Highlighter",
      "Liquid Lipstick",
      "Lip Oil",
    ],
  },
  {
    id: "window-carton",
    eyebrow: "Die-cut + PET window",
    title: "Window carton",
    description:
      "Lets consumer see actual component/shade while retaining branding area on board.",
    image: Image2,
    typicalUse: "Pencils (to show shade), liquid lipstick, gloss, mascara, concealer",
    variants: [
      "Front or Side Window",
      "Partial or Full Weight Window",
      "Shaped Die Cuts",
    ],
  },
  {
    id: "blister-pack-face-seal",
    eyebrow: "Card + Blister",
    title: "Blister pack - face seal",
    description:
      "Good for mass retail/pharmacy; high pilfer-resistance and hanging display (euro-hole).",
    image: Image3,
    typicalUse: "Pencils, nail whitener, budget mascaras/liners, starter kits",
    variants: [
      "Single Cavity",
      "Multi Cavity (pencil + sharpener, pencil + brow gel, liner + stencil)",
    ],
  },
  {
    id: "clamshell-blister-pack",
    eyebrow: "Clamshell",
    title: "Blister pack",
    description:
      "Strong product protection; often used where visibility and tamper-evidence are key.",
    image: Image4,
    typicalUse: "Larger sets (pencil + bottle combos, mini sets)",
    variants: ["Hinge clamshell", "Tri fold clamshell", "Trapped blister"],
  },
  {
    id: "gift-set-carton",
    eyebrow: "Mono Carton",
    title: "Gift / Set Carton",
    description:
      "Supports premium unboxing; ideal for festive/limited editions and export gift SKUs.",
    image: Image5,
    typicalUse:
      "Shade sets (lip liners, jumbo crayons, eyeshadow sticks), combo kits (contour + highlight, liner + mascara)",
    variants: ["Rigid box", "Folding Carton with Tray", "Slipcase + Inner Drawer"],
  },
  {
    id: "full-body-shrink-sleeve",
    eyebrow: "Full Body",
    title: "Shrink sleeve",
    description:
      "Allows full-coverage graphics on curved bottles; also used for bundle packs.",
    image: Image6,
    typicalUse: "Mascara, liquid eyeliner vials, lip gloss/oil, liquid lipstick",
    variants: [
      "360-degree full-body sleeve",
      "Registered Perforation",
      "Tamper-Evident Neck Band Extension",
    ],
  },
  {
    id: "band-partial-shrink-sleeve",
    eyebrow: "Band / Partial",
    title: "Shrink Sleeve",
    description:
      "Mainly for tamper-evidence or promo messaging without changing the core label.",
    image: Image7,
    typicalUse: "Mascara, lip gloss/oil, liquid lipstick, concealer",
    variants: ["Neck band only", "Shoulder Band", "Mid-body Promotional Band"],
  },
  {
    id: "multi-pack-bundle-carton",
    eyebrow: "Bundle Carton",
    title: "Multi-Pack / Bundle Carton",
    description:
      "Used for value sets and promotions, helps push volume with minimal extra design work.",
    image: Image8,
    typicalUse: "Pencil duos/trios; mascara + liner; lip liner + lipstick",
    variants: [
      "Sleeve around multiple units",
      "Partitioned Carton with Cavities",
      "Window Multipack",
    ],
  },
  {
    id: "counter-display-unit-pos-tray",
    eyebrow: "CDU / POS tray",
    title: "Counter Display Unit (CDU) / POS tray",
    description:
      "Designed to sit on counters; often holds 6-24 pieces standing upright by shade.",
    image: Image9,
    typicalUse: "Any high-turn shade product (lip liners, pencils, gloss, mascara)",
    variants: [
      "Pre-glued Display Tray",
      "Tiered Step Display",
      "Knock-Down CDU Shipped Flat",
    ],
  },
  {
    id: "inner-trays-inserts",
    eyebrow: "Mono Carton",
    title: "Inner Trays / Inserts",
    description:
      "Stabilizes heavy or fragile components; improves premium feel and transit protection.",
    image: Image10,
    typicalUse: "Used inside cartons for pencils and bottles",
    variants: [
      "Die-cut Board Inserts",
      "Thermoformed Plastic Trays",
      "Pulp/Molded Fiber Trays",
    ],
  },
];

function Packaging() {
  const [activeSlide, setActiveSlide] = useState(0);
  const touchStartX = useRef(null);

  const goToPreviousSlide = () => {
    setActiveSlide((current) =>
      current === 0 ? packagingSlides.length - 1 : current - 1
    );
  };

  const goToNextSlide = () => {
    setActiveSlide((current) =>
      current === packagingSlides.length - 1 ? 0 : current + 1
    );
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) {
      return;
    }

    const swipeDistance = event.changedTouches[0].clientX - touchStartX.current;
    const swipeThreshold = 50;

    if (swipeDistance > swipeThreshold) {
      goToPreviousSlide();
    }

    if (swipeDistance < -swipeThreshold) {
      goToNextSlide();
    }

    touchStartX.current = null;
  };

  return (
    <section className="template home-packaging" id="packaging">
      <div className="template-heading">
        <h2>
          Explore Our
          <br />
          <span> Packaging Types </span> <br />
        </h2>
        <p>
          Built to support product safety, strong shelf presence, and seamless
          branding across multiple formats and market requirements.
        </p>
      </div>
      <div className="home-packaging-container">
        <div
          className="home-packaging-carousel-viewport"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="home-packaging-carousel-track"
            style={{ transform: `translateX(-${activeSlide * 100}%)` }}
          >
            {packagingSlides.map((slide) => (
              <article className="home-packaging-set" key={slide.id}>
                <div className="home-packaging-set-img image-zoom-frame">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="image-zoom-target"
                  />
                </div>
                <div className="home-packaging-set-text">
                  <div className="home-packaging-set-text-heading">
                    <div className="home-packaging-set-text-heading-head">
                      <span>{slide.eyebrow}</span>
                      <h3>{slide.title}</h3>
                    </div>
                    <p>{slide.description}</p>
                  </div>
                  <hr />
                  <div className="home-packaging-set-text-content">
                    <h4>Typical Use</h4>
                    <p>{slide.typicalUse}</p>
                  </div>
                  <hr />
                  <div className="home-packaging-set-text-content">
                    <h4>Key Variants</h4>
                    <div className="home-packaging-set-text-spans">
                      {slide.variants.map((variant) => (
                        <span key={variant}>{variant}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div
          className="home-packaging-carousel-controls"
          aria-label="Packaging carousel controls"
        >
          <button
            type="button"
            className="home-packaging-carousel-button"
            onClick={goToPreviousSlide}
            aria-label="Previous packaging type"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M15 18L9 12L15 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <div className="home-packaging-carousel-dots" aria-hidden="true">
            {packagingSlides.map((slide, index) => (
              <span
                key={slide.id}
                className={
                  index === activeSlide
                    ? "home-packaging-carousel-dot active"
                    : "home-packaging-carousel-dot"
                }
              />
            ))}
          </div>
          <button
            type="button"
            className="home-packaging-carousel-button"
            onClick={goToNextSlide}
            aria-label="Next packaging type"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M9 18L15 12L9 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

export default Packaging;
