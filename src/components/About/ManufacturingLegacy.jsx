function ManufacturingLegacy() {
  const mosaicTiles = Array.from({ length: 16 }, (_, index) => index + 1);
  return (
    <section className="about-manufacturing" id="manufacturing-legacy">
      <div className="about-manufacturing-content">
        <div className="about-manufacturing-heading">
          <h2>
            <span>Our</span> Manufacturing
            <br />
            Legacy
          </h2>
          <p className="about-manufacturing-intro">
            Since 1984, Standard Pencil has remained focused on one mission:
            helping beauty brands bring high-quality cosmetic products to market
            with confidence.
          </p>
        </div>

        <div className="about-manufacturing-copy">
          <p>
            Over the years, we have evolved into a trusted OEM manufacturing
            partner for eye care and lip care products, supporting brands with
            custom formulations, packaging solutions, and reliable production
            capabilities.
          </p>
          <p>
            Our legacy is built on quality, consistency, and continuous
            innovation. Backed by R&D, compliance driven processes, and rigorous
            quality control, we help brands create products that are ready for
            today's beauty market.
          </p>
        </div>
      </div>

      <div className="about-manufacturing-visual">
        <div className="about-manufacturing-visual-head">
          <h3>
            Built for Brands,
            <br />
            Not Shelves
          </h3>
        </div>

        <div className="about-manufacturing-mosaic" aria-hidden="true">
          {mosaicTiles.map((tile) => (
            <div
              key={tile}
              className={`about-manufacturing-tile about-manufacturing-tile-${tile}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ManufacturingLegacy;
