import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Partner from "./pages/Partner.jsx";
import { Header, Footer, InquiryForm, SectionHeading, categories } from "./Shared.jsx";

const capabilities = [
  ["Wholesale distribution", "Case, bulk and recurring supply opportunities for commercial buyers, subject to product availability and supplier terms."],
  ["Strategic sourcing", "Identify products and suitable supply partners across essential consumer goods and non-prescription healthcare categories."],
  ["Procurement coordination", "Coordinate purchasing requirements, supplier documentation, order details and replenishment planning."],
  ["Supplier partnerships", "Build lasting relationships around category alignment, responsible distribution and professional communication."]
];

const standards = [
  ["Responsible sourcing", "Prioritize manufacturers, authorized distributors and verifiable wholesale sources."],
  ["Product traceability", "Maintain procurement documentation to support product authenticity and supply-chain accountability."],
  ["Brand integrity", "Respect applicable supplier agreements, distribution restrictions and pricing policies."],
  ["Quality handling", "Follow applicable product storage, handling and transportation requirements."],
  ["Scope of supply", "Focus on non-prescription products and general consumer goods. Prescription drug distribution is not part of our operating model."],
  ["Long-term relationships", "Evaluate new supply opportunities with a focus on reliability, category fit and sustainable growth."]
];

function HomePage() {
  return (
    <div className="site-shell">
      <Header />
      <main id="home">
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-content">
              <p className="eyebrow">Wholesale distribution &amp; procurement</p>
              <h1>Connecting supply.<br />Creating opportunity.</h1>
              <p className="hero-copy">
                Strategic Commerce Group LLC is an Arizona-based wholesale distribution
                company focused on essential consumer goods, responsible sourcing and
                long-term business-to-business supply relationships.
              </p>
              <div className="hero-actions">
                <a className="button button-accent" href="#distribution">Explore our capabilities</a>
                <a className="button button-outline" href="/partner">Become a partner</a>
              </div>
              <div className="hero-trust-row">
                <span>U.S.-based</span><span>B2B focused</span><span>Supplier aligned</span>
              </div>
            </div>
            <div className="hero-panel">
              <div className="hero-panel-label">Our distribution approach</div>
              <div className="flow-step">
                <div className="flow-marker" aria-hidden="true">M</div>
                <div><h2>Manufacturers &amp; suppliers</h2><p>Product sourcing and supply relationships</p></div>
              </div>
              <div className="flow-connector" aria-hidden="true"></div>
              <div className="flow-step flow-highlight">
                <div className="flow-marker" aria-hidden="true">SCG</div>
                <div><h2>Strategic Commerce Group</h2><p>Procurement and distribution coordination</p></div>
              </div>
              <div className="flow-connector" aria-hidden="true"></div>
              <div className="flow-step">
                <div className="flow-marker" aria-hidden="true">B2B</div>
                <div><h2>Commercial customers</h2><p>Wholesale and business supply opportunities</p></div>
              </div>
              <p className="hero-panel-note">Built around transparency, product integrity and dependable business relationships.</p>
            </div>
          </div>
        </section>

        <section className="value-strip" aria-label="Operating focus">
          <div className="container value-grid">
            <div><strong>Wholesale</strong><span>Distribution focus</span></div>
            <div><strong>Direct B2B</strong><span>Commercial purchasing</span></div>
            <div><strong>Multi-category</strong><span>Product sourcing</span></div>
            <div><strong>Responsible</strong><span>Supply relationships</span></div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="container split">
            <SectionHeading eyebrow="About SCG" title="A business built on dependable supply relationships." />
            <div className="body-copy">
              <p>Strategic Commerce Group LLC connects manufacturers, distributors and commercial buyers through focused procurement and wholesale distribution. We work to develop reliable supply relationships that respect supplier policies and serve business customers.</p>
              <p>Our approach centers on clear communication, responsible sourcing, documented purchasing and opportunities for sustainable growth.</p>
            </div>
          </div>
        </section>

        <section className="section section-soft" id="distribution">
          <div className="container">
            <SectionHeading eyebrow="Capabilities" title="Wholesale distribution and commercial supply" text="SCG supports business purchasing needs through a focused, supplier-aligned approach." />
            <div className="grid four-up">
              {capabilities.map(([title, text]) => (
                <article className="card" key={title}><h3>{title}</h3><p>{text}</p></article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="medical">
          <div className="container">
            <SectionHeading eyebrow="Product categories" title="Essential goods across key markets" text="Our category focus is designed to serve recurring commercial purchasing needs. Product availability is confirmed by inquiry." />
            <div className="grid three-up">
              {categories.map(({title, description}) => (
                <article className="category-card" key={title}>
                  <h3>{title}</h3><p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-soft" id="brands">
          <div className="container split">
            <SectionHeading eyebrow="Brand relationships" title="Responsible distribution begins with the right partners." />
            <div className="body-copy">
              <p>We seek relationships with manufacturers and verified wholesale suppliers whose products align with our core categories. We evaluate product availability, supplier terms and distribution requirements before making commitments.</p>
              <a className="text-link" href="/partner">Discuss a brand partnership <span aria-hidden="true">→</span></a>
            </div>
          </div>
        </section>

        <section className="section" id="catalog">
          <div className="container catalog-layout">
            <div>
              <SectionHeading eyebrow="Commercial purchasing" title="Request product and pricing information" text="Connect with SCG to discuss the products, quantities, case requirements and delivery needs of your business." />
              <a className="button button-primary" href="mailto:info@strategiccommercegroup.com?subject=Wholesale%20Product%20Inquiry">Request a wholesale quote</a>
            </div>
            <div className="detail-panel" id="orders">
              <h3>What to include in your inquiry</h3>
              <ul className="check-list">
                <li>Company and purchasing contact information</li>
                <li>Brand, product category or item number</li>
                <li>Estimated order quantity and delivery location</li>
                <li>Desired timing and recurring supply requirements</li>
              </ul>
              <p>Quotes, minimums and availability depend on the product and supplier.</p>
            </div>
          </div>
        </section>

        <section className="section section-soft" id="compliance">
          <div className="container">
            <SectionHeading eyebrow="Trust &amp; compliance" title="Product integrity and professional standards" text="Our procurement principles guide how we evaluate supply opportunities and manage business relationships." />
            <div className="grid three-up">
              {standards.map(([title, text]) => (
                <article className="card" key={title}><h3>{title}</h3><p>{text}</p></article>
              ))}
            </div>
          </div>
        </section>

        <section className="section partner-band" id="suppliers">
          <div className="container split align-center">
            <div>
              <p className="eyebrow">Manufacturers &amp; suppliers</p>
              <h2>Let's build a lasting distribution partnership.</h2>
              <p>We welcome conversations with manufacturers, authorized distributors and wholesale suppliers across our core product categories.</p>
            </div>
            <div className="band-actions">
              <a className="button button-accent" href="/partner">Partnership information</a>
              <a className="button button-outline" href="#supplier-application">Submit an inquiry</a>
            </div>
          </div>
        </section>

        <section className="section" id="supplier-application">
          <div className="container split inquiry-layout">
            <SectionHeading eyebrow="Supplier inquiry" title="Start a conversation with SCG." text="Tell us about your company and product lines. We will review your inquiry for category fit and potential supply opportunities." />
            <InquiryForm variant="supplier" />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/partner" element={<Partner />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  );
}
