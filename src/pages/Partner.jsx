import React from "react";
import { Header, Footer, InquiryForm, SectionHeading, categories } from "../Shared.jsx";

const partnershipSteps = [
  ["Initial conversation", "Share your company information, product categories and distribution requirements."],
  ["Category and supply review", "Evaluate product fit, supply availability, purchasing terms and applicable policies."],
  ["Documentation and onboarding", "Discuss required business documentation, supply arrangements and any authorizations."],
  ["Ongoing relationship", "Coordinate agreed purchasing requirements and review opportunities for repeat supply."]
];

export default function Partner() {
  return (
    <div className="site-shell partner-page">
      <Header partner />
      <main>
        <section className="hero partner-hero">
          <div className="container hero-grid">
            <div className="hero-content">
              <p className="eyebrow">Supplier &amp; manufacturer partnerships</p>
              <h1>Strong relationships.<br />Responsible distribution.</h1>
              <p className="hero-copy">Partner with Strategic Commerce Group LLC to explore wholesale supply opportunities, category alignment and a lasting business relationship.</p>
              <div className="hero-actions">
                <a className="button button-accent" href="#partner-form">Request partnership</a>
                <a className="button button-outline" href="#overview">Learn more</a>
              </div>
            </div>
            <div className="hero-panel">
              <p className="hero-panel-label">Our commitment</p>
              <h2>Supplier confidence starts with clear expectations.</h2>
              <ul className="check-list on-dark">
                <li>Verified sourcing and product traceability</li>
                <li>Respect for supplier agreements</li>
                <li>Structured business purchasing</li>
                <li>Professional communication</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section" id="overview">
          <div className="container split">
            <SectionHeading eyebrow="Working together" title="A focused approach to wholesale partnerships." />
            <div className="body-copy">
              <p>Strategic Commerce Group is an Arizona-based wholesale distribution company focused on essential consumer goods and non-prescription healthcare supplies. We are interested in working with manufacturers and verified wholesale suppliers whose product lines align with commercial purchasing requirements.</p>
              <p>Our goal is to establish clear terms, respect distribution policies and develop dependable long-term supply relationships.</p>
            </div>
          </div>
        </section>

        <section className="section section-soft">
          <div className="container">
            <SectionHeading eyebrow="Core categories" title="Product areas we focus on" />
            <div className="grid three-up">
              {categories.map(({title, description}) => (
                <article className="category-card" key={title}>
                  <h3>{title}</h3><p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <SectionHeading eyebrow="Partnership process" title="From initial inquiry to ongoing supply" />
            <ol className="process-grid">
              {partnershipSteps.map(([title, description]) => (
                <li className="card" key={title}><h3>{title}</h3><p>{description}</p></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section section-soft" id="partner-form">
          <div className="container split inquiry-layout">
            <div>
              <SectionHeading eyebrow="Partnership inquiry" title="Let's discuss your product lines." text="Complete the form and our team will evaluate your inquiry for potential category and supply alignment." />
              <p className="contact-note">You may also contact us directly:</p>
              <a className="text-link" href="tel:+14809155598">(480) 915-5598</a>
              <a className="text-link email-link" href="mailto:info@strategiccommercegroup.com">info@strategiccommercegroup.com</a>
            </div>
            <InquiryForm />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
