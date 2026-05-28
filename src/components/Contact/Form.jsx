import React, { useState } from "react";

const progressSteps = Array.from({ length: 7 }, (_, index) => index);

/* ─── Step meta (title + subtitle shown in the card header) ─── */
const STEP_META = [
  {
    title: "Contact Information",
    subtitle: "Let’s start with your basic details",
  },
  {
    title: "Select Products",
    subtitle:
      "Choose the product categories you are interested in. Select all that apply.",
  },
  {
    title: "Product Specifications",
    subtitle: "Tell us about your product requirements and specifications.",
  },
  {
    title: "Quality Claims & Certifications",
    subtitle: "Select the claims and certifications you need",
  },
  {
    title: "Packaging Options",
    subtitle: "Choose your packaging format and specifications",
  },
  {
    title: "Order Details",
    subtitle: "Quantity, timeline, and commercial requirements",
  },
  {
    title: "Review your Enquiry",
    subtitle:
      "Lorem ipsum dolor sit amet consectetur. At ut tellus quis vel in vulputate. dolor sit amet consectetur",
  },
];

/* ─── Step 2 product data ─── */
const PRODUCT_CATEGORIES = [
  {
    category: "Eye Products",
    products: [
      {
        id: "kajal_kohl",
        name: "Kajal/Kohl",
        badge: "Currently Making",
        description: "Traditional soft-core eyeliner",
      },
      {
        id: "gel_eyeliner",
        name: "Gel Eyeliner",
        badge: "Currently Making",
        description: "Waterproof, long-wear",
      },
      {
        id: "eyebrow_definer",
        name: "Eyebrow Definer",
        badge: "Currently Making",
        description: "Firm, powdery formula",
      },
      {
        id: "liquid_eyeliner",
        name: "Liquid Eyeliner",
        badge: "Can Make",
        description: "Ink-well with felt/brush tip",
      },
      {
        id: "mascara_volumizing",
        name: "Mascara - Volumizing",
        badge: "Can Make",
        description: "Thick bristle brush",
      },
      {
        id: "mascara_lengthening",
        name: "Mascara - Lengthening",
        badge: "Can Make",
        description: "Fiber-rich formula",
      },
      {
        id: "brow_gel_mascara",
        name: "Brow Gel/Mascara",
        badge: "Can Make",
        description: "Tinted or clear gel",
      },
      {
        id: "eyeshadow_stick",
        name: "Eyeshadow Stick",
        badge: "Can Make",
        description: "Creamy, highly pigmented",
      },
    ],
  },
  {
    category: "Lip Products",
    products: [
      {
        id: "lip_liner",
        name: "Lip Liner",
        badge: "Currently Making",
        description: "Slim, firm formula, anti-feathering",
      },
      {
        id: "liquid_lipstick",
        name: "Liquid Lipstick",
        badge: "Can Make",
        description: "Matte, long-wear",
      },
      {
        id: "lip_gloss_oil",
        name: "Lip Gloss/Oil",
        badge: "Can Make",
        description: "High shine, vitamin E enriched",
      },
      {
        id: "lip_crayon",
        name: "Lip Crayon",
        badge: "Can Make",
        description: "Jumbo, full coverage matte",
      },
      {
        id: "lip_primer_eraser",
        name: "Lip Primer/Eraser",
        badge: "Can Make",
        description: "Clear/translucent wax base",
      },
    ],
  },
  {
    category: "Face Products",
    products: [
      {
        id: "liquid_concealer",
        name: "Liquid Concealer",
        badge: "Can Make",
        description: "High coverage, doe-foot applicator",
      },
      {
        id: "contour_stick",
        name: "Contour Stick",
        badge: "Can Make",
        description: "Cream-to-powder sculpting",
      },
      {
        id: "liquid_highlighter",
        name: "Liquid Highlighter",
        badge: "Can Make",
        description: "Fluid strobe cream",
      },
      {
        id: "color_corrector",
        name: "Color Corrector",
        badge: "Can Make",
        description: "Targeted correction tones",
      },
      {
        id: "spot_concealer",
        name: "Spot Concealer",
        badge: "Can Make",
        description: "High-coverage stick for blemishes",
      },
    ],
  },
  {
    category: "Specialty Products",
    products: [
      {
        id: "nail_whitener",
        name: "Nail Whitener",
        badge: "Can Make",
        description: "Hard, chalky white core",
      },
      {
        id: "root_touchup_stick",
        name: "Root Touch-Up Stick",
        badge: "Can Make",
        description: "Waxy, pigmented for gray roots",
      },
    ],
  },
];

/* ─── Individual step panels ─── */

function Step1({ onNext, initialData = {} }) {
  const [brandName, setBrandName] = useState(initialData.brand_name || "");
  const [companyName, setCompanyName] = useState(
    initialData.company_name || "",
  );
  const [contactPerson, setContactPerson] = useState(
    initialData.contact_person || "",
  );
  const [email, setEmail] = useState(initialData.email || "");
  const [phone, setPhone] = useState(initialData.phone || "");
  const [country, setCountry] = useState(initialData.country || "");
  const [websiteInstagram, setWebsiteInstagram] = useState(
    initialData.website_instagram || "",
  );

  const [errors, setErrors] = useState({});

  const handlePhoneInput = (e) => {
    const val = e.target.value.replace(/[^0-9]/g, "");
    setPhone(val);
    if (errors.phone) {
      setErrors((prev) => ({ ...prev, phone: "" }));
    }
  };

  const clearError = (field) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!brandName.trim()) {
      newErrors.brand_name = "Required";
    } else if (brandName.trim().length < 2) {
      newErrors.brand_name = "Min 2 characters";
    }

    if (!companyName.trim()) {
      newErrors.company_name = "Required";
    } else if (companyName.trim().length < 2) {
      newErrors.company_name = "Min 2 characters";
    }

    if (!contactPerson.trim()) {
      newErrors.contact_person = "Required";
    } else if (contactPerson.trim().length < 2) {
      newErrors.contact_person = "Min 2 characters";
    } else if (!/^[A-Za-z\s]+$/.test(contactPerson)) {
      newErrors.contact_person = "Letters and spaces only";
    }

    if (!email.trim()) {
      newErrors.email = "Required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Enter a valid email with @";
    }

    if (!phone.trim()) {
      newErrors.phone = "Required";
    } else if (phone.length < 8) {
      newErrors.phone = "Min 8 digits";
    }

    if (!country) {
      newErrors.country = "Required";
    }

    if (websiteInstagram && websiteInstagram.trim()) {
      const urlRegex =
        /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/i;
      if (!urlRegex.test(websiteInstagram)) {
        newErrors.website_instagram = "Invalid URL";
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      const firstErrorKey = Object.keys(newErrors)[0];
      const element = document.getElementsByName(firstErrorKey)[0];
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "center" });
        element.focus();
      }
      return;
    }

    onNext({
      brand_name: brandName,
      company_name: companyName,
      contact_person: contactPerson,
      email: email,
      phone: phone,
      country: country,
      website_instagram: websiteInstagram,
    });
  };

  return (
    <form className="contact-form-fields" onSubmit={handleSubmit} noValidate>
      {/* Honeypot spam filter */}
      <input
        type="text"
        name="_gotcha"
        style={{ display: "none" }}
        tabIndex="-1"
        autoComplete="off"
      />

      <label
        className={`contact-form-field${errors.brand_name ? " is-invalid" : ""}`}
      >
        <span>
          Brand Name<b>*</b>
        </span>
        <input
          type="text"
          name="brand_name"
          placeholder="Type your answer here"
          value={brandName}
          onChange={(e) => {
            setBrandName(e.target.value);
            clearError("brand_name");
          }}
          maxLength="100"
          autoComplete="organization"
        />
        {errors.brand_name && (
          <span className="cfp-error-message">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            {errors.brand_name}
          </span>
        )}
      </label>

      <label
        className={`contact-form-field${errors.company_name ? " is-invalid" : ""}`}
      >
        <span>
          Company Name<b>*</b>
        </span>
        <input
          type="text"
          name="company_name"
          placeholder="Type your answer here"
          value={companyName}
          onChange={(e) => {
            setCompanyName(e.target.value);
            clearError("company_name");
          }}
          maxLength="100"
          autoComplete="organization"
        />
        {errors.company_name && (
          <span className="cfp-error-message">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            {errors.company_name}
          </span>
        )}
      </label>

      <label
        className={`contact-form-field${errors.contact_person ? " is-invalid" : ""}`}
      >
        <span>
          Contact Person<b>*</b>
        </span>
        <input
          type="text"
          name="contact_person"
          placeholder="Type your answer here"
          value={contactPerson}
          onChange={(e) => {
            setContactPerson(e.target.value);
            clearError("contact_person");
          }}
          maxLength="100"
          autoComplete="name"
        />
        {errors.contact_person && (
          <span className="cfp-error-message">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            {errors.contact_person}
          </span>
        )}
      </label>

      <label
        className={`contact-form-field${errors.email ? " is-invalid" : ""}`}
      >
        <span>
          Email<b>*</b>
        </span>
        <input
          type="email"
          name="email"
          placeholder="Type your answer here"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            clearError("email");
          }}
          maxLength="254"
          autoComplete="email"
        />
        {errors.email && (
          <span className="cfp-error-message">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            {errors.email}
          </span>
        )}
      </label>

      <label
        className={`contact-form-field${errors.phone ? " is-invalid" : ""}`}
      >
        <span>
          Phone / WhatsApp Number<b>*</b>
        </span>
        <input
          type="text"
          name="phone"
          placeholder="Type your answer here"
          value={phone}
          maxLength="11"
          autoComplete="tel"
          inputMode="numeric"
          onInput={handlePhoneInput}
        />
        {errors.phone && (
          <span className="cfp-error-message">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            {errors.phone}
          </span>
        )}
      </label>

      <label
        className={`contact-form-field${errors.country ? " is-invalid" : ""}`}
      >
        <span>
          Country<b>*</b>
        </span>
        <div className="contact-form-select-wrap">
          <select
            name="country"
            value={country}
            onChange={(e) => {
              setCountry(e.target.value);
              clearError("country");
            }}
          >
            <option value="" disabled>
              Select Country
            </option>
            <option value="India">India</option>
            <option value="UAE">UAE</option>
            <option value="Saudi Arabia">Saudi Arabia</option>
            <option value="USA">USA</option>
            <option value="UK">UK</option>
            <option value="Singapore">Singapore</option>
            <option value="Malaysia">Malaysia</option>
            <option value="Other">Other</option>
          </select>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M5 7.5L10 12.5L15 7.5"
              stroke="#8C8C8C"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        {errors.country && (
          <span className="cfp-error-message">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            {errors.country}
          </span>
        )}
      </label>

      <label
        className={`contact-form-field${errors.website_instagram ? " is-invalid" : ""}`}
      >
        <span>Website / Instagram (optional)</span>
        <input
          type="url"
          name="website_instagram"
          placeholder="Type your answer here"
          value={websiteInstagram}
          onChange={(e) => {
            setWebsiteInstagram(e.target.value);
            clearError("website_instagram");
          }}
          maxLength="200"
          autoComplete="url"
        />
        {errors.website_instagram && (
          <span className="cfp-error-message">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            {errors.website_instagram}
          </span>
        )}
      </label>

      <NextButton />
    </form>
  );
}

/* ─── Step 2: Select Products ─── */
function Step2({ onNext, onPrev, initialData = {} }) {
  const [selected, setSelected] = useState(initialData.selectedProducts || {});

  const toggle = (id) => {
    setSelected((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onNext({ selectedProducts: selected });
  };

  return (
    <form className="contact-form-fields" onSubmit={handleSubmit}>
      <div className="cfp-product-list">
        {PRODUCT_CATEGORIES.map((cat) => (
          <div key={cat.category} className="cfp-product-category">
            <p className="cfp-product-category-title">{cat.category}</p>
            <div className="cfp-product-grid">
              {cat.products.map((p) => (
                <label
                  key={p.id}
                  className={`cfp-product-item${selected[p.id] ? " is-checked" : ""}`}
                >
                  <input
                    type="checkbox"
                    name={`product_${p.id}`}
                    checked={!!selected[p.id]}
                    onChange={() => toggle(p.id)}
                    className="cfp-product-checkbox"
                  />
                  <span className="cfp-product-check-box">
                    {selected[p.id] && (
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M2 6L5 9L10 3"
                          stroke="#fff"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </span>
                  <span className="cfp-product-info">
                    <span className="cfp-product-row">
                      <span className="cfp-product-name">{p.name}</span>
                      {p.badge && (
                        <span
                          className={`cfp-product-badge${p.badge === "Can Make" ? " is-can-make" : ""}`}
                        >
                          {p.badge}
                        </span>
                      )}
                    </span>
                    {p.description && (
                      <span className="cfp-product-description">
                        {p.description}
                      </span>
                    )}
                  </span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="contact-form-nav">
        <button
          type="button"
          className="contact-form-button-prev"
          onClick={onPrev}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M12.5 15L7.5 10L12.5 5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Previous</span>
        </button>
        <NextButton />
      </div>
    </form>
  );
}

/* ─── Reusable radio-option group ─── */
function RadioGroup({ name, options, value, onChange }) {
  return (
    <div className="cfp-radio-list">
      {options.map((opt) => (
        <label
          key={opt}
          className={`cfp-radio-item${value === opt ? " is-selected" : ""}`}
        >
          <input
            type="radio"
            name={name}
            value={opt}
            checked={value === opt}
            onChange={() => onChange(opt)}
            className="cfp-radio-input"
          />
          <span className="cfp-radio-circle" />
          <span className="cfp-radio-label">{opt}</span>
        </label>
      ))}
    </div>
  );
}

/* ─── Step 3: Product Specifications ─── */
function Step3({ onNext, onPrev, initialData = {} }) {
  const [projectType, setProjectType] = useState(initialData.projectType || "");
  const [targetPositioning, setTargetPositioning] = useState(
    initialData.targetPositioning || "",
  );
  const [shades, setShades] = useState(initialData.shades || "");
  const [formulation, setFormulation] = useState(initialData.formulation || "");

  const [errors, setErrors] = useState({});

  const clearError = (field) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!projectType) {
      newErrors.project_type = "Required";
    }
    if (!targetPositioning) {
      newErrors.target_positioning = "Required";
    }
    if (!formulation) {
      newErrors.formulation_type = "Required";
    }

    if (shades !== "") {
      const shadesNum = parseInt(shades, 10);
      if (isNaN(shadesNum) || shadesNum < 1 || shadesNum > 30) {
        newErrors.num_shades = "Must be 1-30";
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onNext({
      projectType,
      targetPositioning,
      shades,
      formulation,
    });
  };

  return (
    <form className="contact-form-fields" onSubmit={handleSubmit}>
      {/* Project Type */}
      <div
        className={`contact-form-field${errors.project_type ? " is-invalid" : ""}`}
      >
        <span>
          Project Type<b>*</b>
        </span>
        <RadioGroup
          name="project_type"
          options={[
            "New Development - Starting from scratch",
            "Redesign Existing - Improving current product",
          ]}
          value={projectType}
          onChange={(val) => {
            setProjectType(val);
            clearError("project_type");
          }}
        />
        {errors.project_type && (
          <span className="cfp-error-message">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            {errors.project_type}
          </span>
        )}
      </div>

      {/* Target Positioning */}
      <div
        className={`contact-form-field${errors.target_positioning ? " is-invalid" : ""}`}
      >
        <span>
          Target Positioning<b>*</b>
        </span>
        <RadioGroup
          name="target_positioning"
          options={[
            "Mass/Economy - Value pricing",
            "Mid-range - Balanced quality & price",
            "Premium/Prestige - High-end luxury",
          ]}
          value={targetPositioning}
          onChange={(val) => {
            setTargetPositioning(val);
            clearError("target_positioning");
          }}
        />
        {errors.target_positioning && (
          <span className="cfp-error-message">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            {errors.target_positioning}
          </span>
        )}
      </div>

      {/* Number of Shades */}
      <div
        className={`contact-form-field${errors.num_shades ? " is-invalid" : ""}`}
      >
        <span>Number of Shades Required</span>
        <input
          type="number"
          name="num_shades"
          placeholder="e.g., 10"
          value={shades}
          min="1"
          max="30"
          onChange={(e) => {
            setShades(e.target.value);
            clearError("num_shades");
          }}
        />
        {errors.num_shades ? (
          <span className="cfp-error-message">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            {errors.num_shades}
          </span>
        ) : (
          <p className="cfp-field-hint">
            Based on your selection, we can offer 1-30 shades per product type
          </p>
        )}
      </div>

      {/* Formulation Type */}
      <div
        className={`contact-form-field${errors.formulation_type ? " is-invalid" : ""}`}
      >
        <span>
          Formulation Type<b>*</b>
        </span>
        <RadioGroup
          name="formulation_type"
          options={[
            "Nature-Led - Botanical oils, natural ingredients, clean beauty",
            "Performance-Driven - Long-wear, transfer-resistant, intense payoff",
            "Sensitive-Skin Friendly - Minimal irritation, tested formulas",
            "Custom/Brand Match - Match to reference product",
          ]}
          value={formulation}
          onChange={(val) => {
            setFormulation(val);
            clearError("formulation_type");
          }}
        />
        {errors.formulation_type && (
          <span className="cfp-error-message">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            {errors.formulation_type}
          </span>
        )}
      </div>

      <div className="contact-form-nav">
        <button
          type="button"
          className="contact-form-button-prev"
          onClick={onPrev}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M12.5 15L7.5 10L12.5 5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Previous</span>
        </button>
        <NextButton />
      </div>
    </form>
  );
}

/* ─── Step 4 Product Claims Data ─── */
const CLAIMS_DATA = [
  {
    category: "Safety & Purity Claims",
    claims: [
      { id: "lead_free", name: "Lead-free" },
      { id: "arsenic_free", name: "Arsenic-free" },
      { id: "heavy_metal_free", name: "Heavy metal-free" },
      { id: "paraben_free", name: "Paraben-free" },
      { id: "cadmium_free", name: "Cadmium-free" },
    ],
  },
  {
    category: "Performance Claims",
    claims: [
      { id: "smudge_proof", name: "Smudge-proof" },
      { id: "waterproof", name: "Waterproof" },
      { id: "long_lasting", name: "Long-lasting (8-24 hours)" },
      { id: "easy_glide", name: "Easy glide" },
      { id: "highly_pigmented", name: "Highly pigmented" },
      { id: "transfer_proof", name: "Transfer-proof" },
    ],
  },
  {
    category: "Natural & Clean Beauty",
    claims: [
      { id: "ayurvedic", name: "Ayurvedic" },
      { id: "vegan", name: "Vegan" },
      { id: "cruelty_free", name: "Cruelty-free" },
      { id: "natural_ingredients", name: "Natural ingredients" },
      { id: "herbal_plant_based", name: "Herbal/Plant-based" },
    ],
  },
  {
    category: "Certifications Required",
    claims: [
      { id: "dermatologist_tested", name: "Dermatologist-tested" },
      { id: "ophthalmologist_tested", name: "Ophthalmologist-tested" },
      { id: "hypoallergenic", name: "Hypoallergenic" },
      { id: "fda_compliant", name: "FDA compliant" },
      { id: "halal", name: "Halal" },
    ],
  },
];

/* ─── Step 4: Quality Claims & Certifications ─── */
function Step4({ onNext, onPrev, initialData = {} }) {
  const [selected, setSelected] = useState(initialData.selectedClaims || {});

  const toggle = (id) => setSelected((prev) => ({ ...prev, [id]: !prev[id] }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onNext({ selectedClaims: selected });
  };

  return (
    <form className="contact-form-fields" onSubmit={handleSubmit}>
      <div className="cfp-claims-container">
        {CLAIMS_DATA.map((cat, catIdx) => (
          <div key={catIdx} className="cfp-claims-section">
            <p className="cfp-claims-category-title">{cat.category}</p>
            <div className="cfp-claims-grid">
              {cat.claims.map((claim) => (
                <label
                  key={claim.id}
                  className={`cfp-claims-item${selected[claim.id] ? " is-checked" : ""}`}
                >
                  <input
                    type="checkbox"
                    name={`claim_${claim.id}`}
                    checked={!!selected[claim.id]}
                    onChange={() => toggle(claim.id)}
                    className="cfp-claims-checkbox"
                  />
                  <span className="cfp-claims-check-box">
                    {selected[claim.id] && (
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M2 6L5 9L10 3"
                          stroke="#fff"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </span>
                  <span className="cfp-claims-name">{claim.name}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="contact-form-nav">
        <button
          type="button"
          className="contact-form-button-prev"
          onClick={onPrev}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M12.5 15L7.5 10L12.5 5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Previous</span>
        </button>
        <NextButton />
      </div>
    </form>
  );
}

/* ─── Step 5: Packaging Options ─── */
function Step5({ onNext, onPrev, initialData = {} }) {
  const [pencilFormat, setPencilFormat] = useState(
    initialData.pencilFormat || "",
  );
  const [customPencilFormat, setCustomPencilFormat] = useState(
    initialData.customPencilFormat || "",
  );
  const [outerPackaging, setOuterPackaging] = useState(
    initialData.outerPackaging || "",
  );
  const [customOuterPackaging, setCustomOuterPackaging] = useState(
    initialData.customOuterPackaging || "",
  );
  const [printing, setPrinting] = useState(initialData.printing || "");
  const [referenceLink, setReferenceLink] = useState(
    initialData.referenceLink || "",
  );

  const [errors, setErrors] = useState({});

  const clearError = (field) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!pencilFormat) {
      newErrors.pencil_format = "Required";
    } else if (
      pencilFormat === "Custom - Please specify in comments" &&
      !customPencilFormat.trim()
    ) {
      newErrors.custom_pencil_format = "Required";
    }
    if (!outerPackaging) {
      newErrors.outer_packaging = "Required";
    } else if (
      outerPackaging === "Custom - Please specify in comments" &&
      !customOuterPackaging.trim()
    ) {
      newErrors.custom_outer_packaging = "Required";
    }
    if (!printing) {
      newErrors.printing = "Required";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onNext({
      pencilFormat,
      customPencilFormat,
      outerPackaging,
      customOuterPackaging,
      printing,
      referenceLink,
    });
  };

  return (
    <form className="contact-form-fields" onSubmit={handleSubmit}>
      {/* Pencil Format */}
      <label
        className={`contact-form-field${errors.pencil_format ? " is-invalid" : ""}`}
      >
        <span>
          Pencil Format<b>*</b>
        </span>
        <div className="contact-form-select-wrap">
          <select
            name="pencil_format"
            value={pencilFormat}
            onChange={(e) => {
              setPencilFormat(e.target.value);
              clearError("pencil_format");
            }}
          >
            <option value="" disabled>
              Select Format
            </option>
            <option value="Slim Round - 170mm x 7.5mm (3.5-4.5g)">
              Slim Round - 170mm x 7.5mm (3.5-4.5g)
            </option>
            <option value="Medium Round - 145mm x 8.5mm (5.0-6.0g)">
              Medium Round - 145mm x 8.5mm (5.0-6.0g)
            </option>
            <option value="Jumbo/Chubby - 85mm x 11.0mm (8.5-9.2g)">
              Jumbo/Chubby - 85mm x 11.0mm (8.5-9.2g)
            </option>
            <option value="Liquid Bottle - Mascara/Gloss">
              Liquid Bottle - Mascara/Gloss
            </option>
            <option value="Liquid Vial - Eyeliner/Highlighter">
              Liquid Vial - Eyeliner/Highlighter
            </option>
            <option value="Custom - Please specify in comments">
              Custom - Please specify in comments
            </option>
          </select>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M5 7.5L10 12.5L15 7.5"
              stroke="#8C8C8C"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        {errors.pencil_format ? (
          <span className="cfp-error-message">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            {errors.pencil_format}
          </span>
        ) : (
          <p className="cfp-field-hint">
            Core diameter ranges from 4.0mm to 9.5mm depending on format
          </p>
        )}
      </label>

      {pencilFormat === "Custom - Please specify in comments" && (
        <label
          className={`contact-form-field${errors.custom_pencil_format ? " is-invalid" : ""}`}
          style={{ marginTop: "1rem" }}
        >
          <span>
            Custom Pencil Format Specification<b>*</b>
          </span>
          <input
            type="text"
            name="custom_pencil_format"
            placeholder="Describe your custom pencil format requirements"
            value={customPencilFormat}
            onChange={(e) => {
              setCustomPencilFormat(e.target.value);
              clearError("custom_pencil_format");
            }}
            maxLength="200"
          />
          {errors.custom_pencil_format && (
            <span className="cfp-error-message">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
              {errors.custom_pencil_format}
            </span>
          )}
        </label>
      )}

      {/* Outer Packaging Type */}
      <label
        className={`contact-form-field${errors.outer_packaging ? " is-invalid" : ""}`}
      >
        <span>
          Outer Packaging Type<b>*</b>
        </span>
        <div className="contact-form-select-wrap">
          <select
            name="outer_packaging"
            value={outerPackaging}
            onChange={(e) => {
              setOuterPackaging(e.target.value);
              clearError("outer_packaging");
            }}
          >
            <option value="" disabled>
              Select Packaging Type
            </option>
            <option value="Paperboard Folding Carton (mono-carton) - Most common">
              Paperboard Folding Carton (mono-carton) - Most common
            </option>
            <option value="Window Carton - Shows product shade">
              Window Carton - Shows product shade
            </option>
            <option value="Blister Pack - Face seal (card + blister)">
              Blister Pack - Face seal (card + blister)
            </option>
            <option value="Blister Pack - Clamshell (hinged)">
              Blister Pack - Clamshell (hinged)
            </option>
            <option value="Gift/Set Carton - Premium rigid box">
              Gift/Set Carton - Premium rigid box
            </option>
            <option value="Shrink Sleeve - Full body (360° graphics)">
              Shrink Sleeve - Full body (360° graphics)
            </option>
            <option value="Shrink Sleeve - Band/partial">
              Shrink Sleeve - Band/partial
            </option>
            <option value="Multi-pack/Bundle Carton">
              Multi-pack/Bundle Carton
            </option>
            <option value="Counter Display Unit (CDU/POS)">
              Counter Display Unit (CDU/POS)
            </option>
            <option value="Custom - Please specify in comments">
              Custom - Please specify in comments
            </option>
          </select>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M5 7.5L10 12.5L15 7.5"
              stroke="#8C8C8C"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        {errors.outer_packaging && (
          <span className="cfp-error-message">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            {errors.outer_packaging}
          </span>
        )}
      </label>

      {outerPackaging === "Custom - Please specify in comments" && (
        <label
          className={`contact-form-field${errors.custom_outer_packaging ? " is-invalid" : ""}`}
          style={{ marginTop: "1rem" }}
        >
          <span>
            Custom Packaging Specification<b>*</b>
          </span>
          <input
            type="text"
            name="custom_outer_packaging"
            placeholder="Describe your custom packaging requirements"
            value={customOuterPackaging}
            onChange={(e) => {
              setCustomOuterPackaging(e.target.value);
              clearError("custom_outer_packaging");
            }}
            maxLength="200"
          />
          {errors.custom_outer_packaging && (
            <span className="cfp-error-message">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
              </svg>
              {errors.custom_outer_packaging}
            </span>
          )}
        </label>
      )}

      {/* Printing on Product */}
      <label
        className={`contact-form-field${errors.printing ? " is-invalid" : ""}`}
      >
        <span>
          Printing on Product<b>*</b>
        </span>
        <div className="contact-form-select-wrap">
          <select
            name="printing_product"
            value={printing}
            onChange={(e) => {
              setPrinting(e.target.value);
              clearError("printing");
            }}
          >
            <option value="" disabled>
              Select Printing Method
            </option>
            <option value="Hot Foil Stamping - Gold/Silver/Rose Gold (premium)">
              Hot Foil Stamping - Gold/Silver/Rose Gold (premium)
            </option>
            <option value="Silk Screen Printing - High opacity, durable">
              Silk Screen Printing - High opacity, durable
            </option>
            <option value="Laser Batch Coding - MFG/EXP/Lot codes">
              Laser Batch Coding - MFG/EXP/Lot codes
            </option>
            <option value="Multi-color CMYK - Full color">
              Multi-color CMYK - Full color
            </option>
            <option value="No Printing Required">No Printing Required</option>
          </select>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M5 7.5L10 12.5L15 7.5"
              stroke="#8C8C8C"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        {errors.printing && (
          <span className="cfp-error-message">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            {errors.printing}
          </span>
        )}
      </label>

      {/* Reference Images Link */}
      <label className="contact-form-field">
        <span>Reference Images Link (Optional)</span>
        <input
          type="url"
          name="reference_link"
          placeholder="Paste Google Drive link"
          value={referenceLink}
          onChange={(e) => setReferenceLink(e.target.value)}
          maxLength="500"
          autoComplete="url"
        />
      </label>

      <div className="contact-form-nav">
        <button
          type="button"
          className="contact-form-button-prev"
          onClick={onPrev}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M12.5 15L7.5 10L12.5 5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Previous</span>
        </button>
        <NextButton />
      </div>
    </form>
  );
}

/* ─── Step 6: Order Details ─── */
function Step6({ onNext, onPrev, initialData = {} }) {
  const [quantity, setQuantity] = useState(initialData.orderQuantity || "");
  const [orderValue, setOrderValue] = useState(initialData.orderValue || "");
  const [launchDate, setLaunchDate] = useState(initialData.launchDate || "");
  const [needsSamples, setNeedsSamples] = useState(
    initialData.needsSamples || "",
  );
  const [markets, setMarkets] = useState(initialData.targetMarkets || {});
  const [comments, setComments] = useState(
    initialData.additionalComments || "",
  );

  const [errors, setErrors] = useState({});

  // Custom Calendar state
  const [showCalendar, setShowCalendar] = useState(false);
  const [currentDate, setCurrentDate] = useState(new Date());

  const daysOfWeek = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const getDaysInMonth = (year, month) =>
    new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

  const handlePrevMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1),
    );
  };

  const handleNextMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1),
    );
  };

  const clearError = (field) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleSelectDay = (day) => {
    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, "0");
    const d = String(day).padStart(2, "0");
    setLaunchDate(`${d}-${month}-${year}`);
    setShowCalendar(false);
    clearError("launch_date");
  };

  const renderCalendarDays = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);

    const blanks = Array.from({ length: firstDay }, (_, i) => (
      <div
        key={`blank-${i}`}
        className="cfp-cal-day blanks"
        style={{ visibility: "hidden" }}
      />
    ));

    const days = Array.from({ length: daysInMonth }, (_, i) => {
      const dayNum = i + 1;
      return (
        <button
          type="button"
          key={`day-${dayNum}`}
          className="cfp-cal-day-btn"
          onClick={() => handleSelectDay(dayNum)}
        >
          {dayNum}
        </button>
      );
    });

    return [...blanks, ...days];
  };

  const toggleMarket = (market) => {
    setMarkets((prev) => ({ ...prev, [market]: !prev[market] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!quantity) {
      newErrors.order_quantity = "Required";
    } else {
      const qVal = parseInt(quantity, 10);
      if (isNaN(qVal) || qVal < 1000) {
        newErrors.order_quantity = "Min 1000";
      }
    }

    if (orderValue) {
      const oVal = parseInt(orderValue, 10);
      if (isNaN(oVal) || oVal <= 0) {
        newErrors.order_value = "Must be > 0";
      }
    }

    if (!launchDate) {
      newErrors.launch_date = "Required";
    } else {
      const datePartsStr = launchDate.split("-").map((x) => x.trim());
      if (datePartsStr.length !== 3) {
        newErrors.launch_date = "Use DD-MM-YYYY";
      } else {
        const day = parseInt(datePartsStr[0], 10);
        const month = parseInt(datePartsStr[1], 10);
        const year = parseInt(datePartsStr[2], 10);
        const dateObj = new Date(year, month - 1, day);
        const isValidDate =
          dateObj.getFullYear() === year &&
          dateObj.getMonth() === month - 1 &&
          dateObj.getDate() === day;

        if (!isValidDate || isNaN(dateObj.getTime())) {
          newErrors.launch_date = "Invalid date";
        } else {
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          if (dateObj <= today) {
            newErrors.launch_date = "Must be future";
          }
        }
      }
    }

    if (!needsSamples) {
      newErrors.needs_samples = "Required";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onNext({
      orderQuantity: quantity,
      orderValue,
      launchDate,
      needsSamples,
      targetMarkets: markets,
      additionalComments: comments,
    });
  };

  return (
    <form className="contact-form-fields" onSubmit={handleSubmit}>
      {/* Approximate Order Quantity */}
      <div
        className={`contact-form-field${errors.order_quantity ? " is-invalid" : ""}`}
      >
        <span>
          Approximate Order Quantity (per shade)<b>*</b>
        </span>
        <input
          type="number"
          name="order_quantity"
          placeholder="e.g., 5000"
          value={quantity}
          min="1000"
          onChange={(e) => {
            setQuantity(e.target.value);
            clearError("order_quantity");
          }}
        />
        {errors.order_quantity ? (
          <span className="cfp-error-message">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            {errors.order_quantity}
          </span>
        ) : (
          <p className="cfp-field-hint">
            Minimum order quantity typically ranges from 1,000 to 5,000 pieces
            per SKU
          </p>
        )}
      </div>

      {/* Total Estimated Order Value */}
      <div
        className={`contact-form-field${errors.order_value ? " is-invalid" : ""}`}
      >
        <span>Total Estimated Order Value</span>
        <input
          type="number"
          name="order_value"
          placeholder="e.g., 50000"
          value={orderValue}
          min="1"
          onChange={(e) => {
            setOrderValue(e.target.value);
            clearError("order_value");
          }}
        />
        {errors.order_value ? (
          <span className="cfp-error-message">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            {errors.order_value}
          </span>
        ) : (
          <p className="cfp-field-hint">
            Total across all products and shades (optional)
          </p>
        )}
      </div>

      {/* Expected Launch Date */}
      <div
        className={`contact-form-field${errors.launch_date ? " is-invalid" : ""}`}
        style={{ position: "relative" }}
      >
        <span>
          Expected Launch Date<b>*</b>
        </span>
        <div className="cfp-date-wrap">
          <input
            type="text"
            name="launch_date"
            placeholder="DD - MM - YYYY"
            value={launchDate}
            onChange={(e) => {
              setLaunchDate(e.target.value);
              clearError("launch_date");
            }}
            className="cfp-date-input"
            onClick={() => setShowCalendar(true)}
          />
          <button
            type="button"
            className="cfp-date-icon-btn"
            onClick={() => setShowCalendar(!showCalendar)}
            aria-label="Toggle calendar"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          </button>

          {showCalendar && (
            <div className="cfp-calendar-popover">
              <div className="cfp-cal-header">
                <button
                  type="button"
                  className="cfp-cal-nav-btn"
                  onClick={handlePrevMonth}
                >
                  &larr;
                </button>
                <span>
                  {monthNames[currentDate.getMonth()]}{" "}
                  {currentDate.getFullYear()}
                </span>
                <button
                  type="button"
                  className="cfp-cal-nav-btn"
                  onClick={handleNextMonth}
                >
                  &rarr;
                </button>
              </div>
              <div className="cfp-cal-weekdays">
                {daysOfWeek.map((day) => (
                  <div key={day}>{day}</div>
                ))}
              </div>
              <div className="cfp-cal-grid">{renderCalendarDays()}</div>
            </div>
          )}
        </div>
        {errors.launch_date && (
          <span className="cfp-error-message">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            {errors.launch_date}
          </span>
        )}
      </div>

      {/* Do you need samples? */}
      <div
        className={`contact-form-field${errors.needs_samples ? " is-invalid" : ""}`}
      >
        <span>
          Do you need samples before bulk order?<b>*</b>
        </span>
        <div className="cfp-radio-list">
          {[
            "Yes - Send samples for approval first",
            "No - Proceed directly to bulk order",
          ].map((opt) => (
            <label
              key={opt}
              className={`cfp-step6-radio-item${needsSamples === opt ? " is-selected" : ""}`}
            >
              <input
                type="radio"
                name="needs_samples"
                value={opt}
                checked={needsSamples === opt}
                onChange={() => {
                  setNeedsSamples(opt);
                  clearError("needs_samples");
                }}
                className="cfp-radio-input"
              />
              <span className="cfp-step6-radio-circle" />
              <span className="cfp-radio-label">{opt}</span>
            </label>
          ))}
        </div>
        {errors.needs_samples && (
          <span className="cfp-error-message">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            {errors.needs_samples}
          </span>
        )}
      </div>

      {/* Target Markets */}
      <div className="contact-form-field">
        <span>Target Markets (Select all that apply)</span>
        <div className="cfp-claims-grid">
          {[
            "India",
            "UAE/Middle East",
            "USA",
            "EU",
            "Southeast Asia",
            "Other",
          ].map((m) => (
            <label
              key={m}
              className={`cfp-claims-item${markets[m] ? " is-checked" : ""}`}
            >
              <input
                type="checkbox"
                checked={!!markets[m]}
                onChange={() => toggleMarket(m)}
                className="cfp-claims-checkbox"
              />
              <span className="cfp-claims-check-box">
                {markets[m] && (
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 6L5 9L10 3"
                      stroke="#fff"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </span>
              <span className="cfp-claims-name">{m}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Additional Requirements */}
      <div className="contact-form-field">
        <span>Additional Requirements or Comments</span>
        <textarea
          name="additional_comments"
          placeholder="Any specific requirements, budget constraints, or special requests..."
          value={comments}
          onChange={(e) => setComments(e.target.value)}
          className="cfp-textarea"
          rows="4"
        />
      </div>

      <div className="contact-form-nav">
        <button
          type="button"
          className="contact-form-button-prev"
          onClick={onPrev}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M12.5 15L7.5 10L12.5 5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Previous</span>
        </button>
        <NextButton />
      </div>
    </form>
  );
}

/* ─── Step 7: Review your Enquiry ─── */
function Step7({ formData, onPrev, onEdit }) {
  const getField = (value, fallback) => value || fallback;

  // Contact Information
  const brandName = getField(formData.brand_name, "");
  const companyName = getField(formData.company_name, "");
  const contactPerson = getField(formData.contact_person, "");
  const email = getField(formData.email, "");

  // Selected Products
  const productsVal = formData.selectedProducts
    ? Object.keys(formData.selectedProducts)
        .filter((k) => formData.selectedProducts[k])
        .join(", ")
    : "";

  // Project Details
  const projectTypeText = formData.projectType
    ? `${formData.projectType} (${formData.targetPositioning || ""}) - ${formData.shades || "0"} Shades, ${formData.formulation || ""}`
    : "";

  // Quality Claims
  const claimsVal = formData.selectedClaims
    ? CLAIMS_DATA.flatMap((cat) => cat.claims)
        .filter((c) => formData.selectedClaims[c.id])
        .map((c) => c.name)
        .join(", ")
    : "";

  // Packaging
  const packagingVal = formData.pencilFormat
    ? `${
        formData.pencilFormat === "Custom - Please specify in comments"
          ? `Custom: ${formData.customPencilFormat || ""}`
          : formData.pencilFormat
      } Pencil, ${
        formData.outerPackaging === "Custom - Please specify in comments"
          ? `Custom: ${formData.customOuterPackaging || ""}`
          : formData.outerPackaging || ""
      }, ${formData.printing || ""}${formData.referenceLink ? ` (Link: ${formData.referenceLink})` : ""}`
    : "";

  // Order Details
  const orderVal = formData.orderQuantity
    ? `Quantity: ${formData.orderQuantity}, Value: ${formData.orderValue || ""}, Launch: ${formData.launchDate || ""}`
    : "";

  // Target Markets
  const marketsVal = formData.targetMarkets
    ? Object.keys(formData.targetMarkets)
        .filter((k) => formData.targetMarkets[k])
        .join(", ")
    : "";

  return (
    <form
      className="contact-form-fields"
      action="https://formspree.io/f/mzdoaolo"
      method="POST"
    >
      {/* Hidden fields — all collected form data sent to Formspree */}
      <input type="hidden" name="brand_name" value={brandName} />
      <input type="hidden" name="company_name" value={companyName} />
      <input type="hidden" name="contact_person" value={contactPerson} />
      <input type="hidden" name="email" value={email} />
      <input type="hidden" name="phone" value={formData.phone || ""} />
      <input type="hidden" name="country" value={formData.country || ""} />
      <input
        type="hidden"
        name="website_instagram"
        value={formData.website_instagram || ""}
      />
      <input type="hidden" name="selected_products" value={productsVal} />
      <input
        type="hidden"
        name="project_type"
        value={formData.projectType || ""}
      />
      <input
        type="hidden"
        name="target_positioning"
        value={formData.targetPositioning || ""}
      />
      <input type="hidden" name="num_shades" value={formData.shades || ""} />
      <input
        type="hidden"
        name="formulation_type"
        value={formData.formulation || ""}
      />
      <input type="hidden" name="quality_claims" value={claimsVal} />
      <input
        type="hidden"
        name="pencil_format"
        value={formData.pencilFormat || ""}
      />
      <input
        type="hidden"
        name="outer_packaging"
        value={
          formData.outerPackaging === "Custom - Please specify in comments"
            ? `Custom: ${formData.customOuterPackaging || ""}`
            : formData.outerPackaging || ""
        }
      />
      <input type="hidden" name="printing" value={formData.printing || ""} />
      <input
        type="hidden"
        name="order_quantity"
        value={formData.orderQuantity || ""}
      />
      <input
        type="hidden"
        name="order_value"
        value={formData.orderValue || ""}
      />
      <input
        type="hidden"
        name="launch_date"
        value={formData.launchDate || ""}
      />
      <input
        type="hidden"
        name="needs_samples"
        value={formData.needsSamples || ""}
      />
      <input type="hidden" name="target_markets" value={marketsVal} />
      <input
        type="hidden"
        name="additional_comments"
        value={formData.additionalComments || ""}
      />
      <input type="hidden" name="project_details" value={projectTypeText} />
      <input type="hidden" name="packaging_details" value={packagingVal} />
      <input type="hidden" name="order_details" value={orderVal} />

      <div className="cfp-review-list">
        {/* Contact Info Card */}
        <div className="cfp-review-card">
          <div className="cfp-review-card-header">
            <h4>Contact Information</h4>
            <button
              type="button"
              className="cfp-review-edit-btn"
              onClick={() => onEdit(0)}
            >
              <span>Edit</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>
          </div>
          <div className="cfp-review-card-content">
            <p>{brandName}</p>
            <p>{companyName}</p>
            <p>{contactPerson}</p>
            <p>{email}</p>
          </div>
        </div>

        {/* Selected Products Card */}
        <div className="cfp-review-card">
          <div className="cfp-review-card-header">
            <h4>Selected Products</h4>
            <button
              type="button"
              className="cfp-review-edit-btn"
              onClick={() => onEdit(1)}
            >
              <span>Edit</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>
          </div>
          <div className="cfp-review-card-content">
            <p>{productsVal || "None selected"}</p>
          </div>
        </div>

        {/* Project Details Card */}
        <div className="cfp-review-card">
          <div className="cfp-review-card-header">
            <h4>Project Details</h4>
            <button
              type="button"
              className="cfp-review-edit-btn"
              onClick={() => onEdit(2)}
            >
              <span>Edit</span>
            </button>
          </div>
          <div className="cfp-review-card-content">
            <p>{projectTypeText || "—"}</p>
          </div>
        </div>

        {/* Quality Claims Card */}
        <div className="cfp-review-card">
          <div className="cfp-review-card-header">
            <h4>Quality Claims</h4>
            <button
              type="button"
              className="cfp-review-edit-btn"
              onClick={() => onEdit(3)}
            >
              <span>Edit</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>
          </div>
          <div className="cfp-review-card-content">
            <p>{claimsVal || "None selected"}</p>
          </div>
        </div>

        {/* Packaging Card */}
        <div className="cfp-review-card">
          <div className="cfp-review-card-header">
            <h4>Packaging</h4>
            <button
              type="button"
              className="cfp-review-edit-btn"
              onClick={() => onEdit(4)}
            >
              <span>Edit</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>
          </div>
          <div className="cfp-review-card-content">
            <p>{packagingVal || "—"}</p>
          </div>
        </div>

        {/* Order Details Card */}
        <div className="cfp-review-card">
          <div className="cfp-review-card-header">
            <h4>Order Details</h4>
            <button
              type="button"
              className="cfp-review-edit-btn"
              onClick={() => onEdit(5)}
            >
              <span>Edit</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>
          </div>
          <div className="cfp-review-card-content">
            <p>{orderVal || "—"}</p>
          </div>
        </div>

        {/* Target Markets Card */}
        <div className="cfp-review-card">
          <div className="cfp-review-card-header">
            <h4>Target Markets</h4>
            <button
              type="button"
              className="cfp-review-edit-btn"
              onClick={() => onEdit(5)}
            >
              <span>Edit</span>
            </button>
          </div>
          <div className="cfp-review-card-content">
            <p>{marketsVal || "None selected"}</p>
          </div>
        </div>
      </div>

      <div className="contact-form-nav">
        <button
          type="button"
          className="contact-form-button-prev"
          onClick={onPrev}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M12.5 15L7.5 10L12.5 5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Previous</span>
        </button>
        <button type="submit" className="contact-form-button">
          <span>Submit</span>
        </button>
      </div>
    </form>
  );
}

function PlaceholderStep({ stepNumber, onNext, onPrev, isLast }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onNext();
  };

  return (
    <form className="contact-form-fields" onSubmit={handleSubmit}>
      <p
        style={{
          color: "#8C8C8C",
          fontSize: "0.95rem",
          marginBottom: "1.5rem",
        }}
      >
        Step {stepNumber} fields coming soon&hellip;
      </p>

      <div className="contact-form-nav">
        <button
          type="button"
          className="contact-form-button-prev"
          onClick={onPrev}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M12.5 15L7.5 10L12.5 5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Previous</span>
        </button>
        <NextButton label={isLast ? "Submit" : "Next"} />
      </div>
    </form>
  );
}

function NextButton({ label = "Next" }) {
  return (
    <button type="submit" className="contact-form-button">
      <span>{label}</span>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M7.5 15L12.5 10L7.5 5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

/* ─── Main Form component ─── */

function Form() {
  const [step, setStep] = useState(0); // 0-indexed, 0–6 = steps
  const [formData, setFormData] = useState({});

  const goNext = (stepData) => {
    if (stepData) {
      setFormData((prev) => ({ ...prev, ...stepData }));
    }
    setStep((s) => s + 1);
  };
  const goPrev = () => setStep((s) => Math.max(0, s - 1));

  const renderStep = () => {
    if (step === 0) return <Step1 onNext={goNext} initialData={formData} />;
    if (step === 1)
      return <Step2 onNext={goNext} onPrev={goPrev} initialData={formData} />;
    if (step === 2)
      return <Step3 onNext={goNext} onPrev={goPrev} initialData={formData} />;
    if (step === 3)
      return <Step4 onNext={goNext} onPrev={goPrev} initialData={formData} />;
    if (step === 4)
      return <Step5 onNext={goNext} onPrev={goPrev} initialData={formData} />;
    if (step === 5)
      return <Step6 onNext={goNext} onPrev={goPrev} initialData={formData} />;
    return (
      <Step7 formData={formData} onPrev={goPrev} onEdit={(s) => setStep(s)} />
    );
  };

  const meta = step < 7 ? STEP_META[step] : STEP_META[6];

  return (
    <section className="contact-form-section">
      <div className="contact-form-shell">
        <div className="contact-form-heading">
          <h2>
            We are always ready to
            <br />
            <span>help you and answer your questions</span>
          </h2>
        </div>

        <div className="contact-form-card">
          {/* Progress dots */}
          <div className="contact-form-progress" aria-hidden="true">
            {progressSteps.map((s) => (
              <span
                key={s}
                className={`contact-form-progress-step${s <= step ? " is-active" : ""}`}
              />
            ))}
          </div>

          {/* Step header */}
          <div className="contact-form-copy">
            <h3>{meta.title}</h3>
            {meta.subtitle && <p>{meta.subtitle}</p>}
          </div>

          {/* Active step panel */}
          {renderStep()}
        </div>

        <div className="contact-form-note">
          <h3>What Happens after you Submit?</h3>
          <p>
            Our team reviews every enquiry personally.
            <br />
            Within 1-2 business day, you&apos;ll hear from a real person not an
            automated reply.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Form;
