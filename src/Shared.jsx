import React, { useState } from "react";

export const categories = [
  {title:"Medical & Home Health",description:"Non-prescription medical supplies, first aid, home monitoring and daily-use healthcare essentials."},
  {title:"Health & Personal Care",description:"Hygiene, personal care, skincare and wellness essentials."},
  {title:"Grocery & Consumables",description:"Packaged goods and everyday consumables for recurring purchasing needs."},
  {title:"Household Essentials",description:"Cleaning, maintenance and practical household products."},
  {title:"Pet Supplies",description:"Pet care, grooming, hygiene and everyday pet essentials."},
  {title:"General Consumer Goods",description:"Complementary product lines aligned with commercial demand and supplier requirements."}
];

const navigation = [
  ["About", "/#about"], ["Distribution", "/#distribution"], ["Categories", "/#medical"],
  ["Brands", "/#brands"], ["Catalog", "/#catalog"], ["Compliance", "/#compliance"],
  ["Suppliers", "/#suppliers"]
];

export function Header({partner = false}) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="topbar">
      <div className="container nav-wrap">
        <a href="/" className="brand" aria-label="Strategic Commerce Group home">
          <span className="logo-crop"><img src="/scg-logo.webp" alt="Strategic Commerce Group LLC" /></span>
        </a>
        <button type="button" className="mobile-toggle" aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? "Close menu" : "Menu"}
        </button>
        <nav id="main-navigation" className={"nav-links" + (menuOpen ? " is-open" : "")} aria-label="Main navigation">
          {navigation.map(([label, url]) => (
            <a key={label} href={partner ? url : url.slice(1)} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a className="nav-cta" href="/partner" aria-current={partner ? "page" : undefined}>Partnerships</a>
        </nav>
      </div>
    </header>
  );
}

export function SectionHeading({eyebrow, title, text}) {
  return (
    <div className="section-heading">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {text && <p className="section-description">{text}</p>}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container footer-grid">
        <div>
          <div className="footer-brand"><span className="logo-crop"><img src="/scg-logo.webp" alt="Strategic Commerce Group LLC" /></span></div>
          <p>Arizona, United States</p>
          <p>Wholesale distribution &amp; procurement</p>
        </div>
        <div>
          <h2>Quick links</h2>
          <a href="/#distribution">Distribution</a>
          <a href="/#medical">Product categories</a>
          <a href="/#compliance">Compliance</a>
          <a href="/partner">Partnerships</a>
        </div>
        <div>
          <h2>Contact SCG</h2>
          <a href="tel:+14809155598">(480) 915-5598</a>
          <a className="email-link" href="mailto:info@strategiccommercegroup.com">info@strategiccommercegroup.com</a>
          <a href="https://www.strategiccommercegroup.com">strategiccommercegroup.com</a>
        </div>
      </div>
      <div className="container footer-bottom">© {new Date().getFullYear()} Strategic Commerce Group LLC. All rights reserved.</div>
    </footer>
  );
}

const ENDPOINT = "https://formspree.io/f/xaqpazwp";

export function InquiryForm({variant = "partner"}) {
  const compact = variant === "supplier";
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  async function submit(event) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form));
    payload._subject = compact
      ? "New Supplier Inquiry - Strategic Commerce Group"
      : "New Supplier Partnership Inquiry - Strategic Commerce Group";
    setStatus("sending");
    setError("");
    try {
      const response = await fetch(ENDPOINT, {
        method:"POST",
        headers:{"Content-Type":"application/json",Accept:"application/json"},
        body:JSON.stringify(payload)
      });
      if (!response.ok) throw new Error("Submission not accepted");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("idle");
      setError("We could not submit your inquiry. Please try again or email info@strategiccommercegroup.com.");
    }
  }

  if (status === "success") {
    return (
      <div className="form-card form-success" role="status" tabIndex={0}>
        <h3>Thank you for your inquiry.</h3>
        <p>Your message has been submitted. We will review your information and follow up as appropriate.</p>
        <button type="button" className="button button-primary" onClick={() => setStatus("idle")}>Send another inquiry</button>
      </div>
    );
  }

  const prefix = compact ? "supplier-" : "partner-";
  return (
    <form className="form-card inquiry-form" action={ENDPOINT} method="POST" onSubmit={submit}>
      <div className="form-grid">
        <label htmlFor={prefix + "name"}>Contact name
          <input id={prefix + "name"} name={compact ? "contactName" : "fullName"} autoComplete="name" required />
        </label>
        <label htmlFor={prefix + "company"}>Company name
          <input id={prefix + "company"} name={compact ? "companyName" : "company"} autoComplete="organization" required />
        </label>
        <label htmlFor={prefix + "email"}>Business email
          <input id={prefix + "email"} name="email" type="email" autoComplete="email" required />
        </label>
        {!compact && <label htmlFor={prefix + "phone"}>Phone (optional)
          <input id={prefix + "phone"} name="phone" type="tel" autoComplete="tel" />
        </label>}
        <label className={compact ? "" : "full-width"} htmlFor={prefix + "category"}>{compact ? "Brand or product lines" : "Product category (optional)"}
          <input id={prefix + "category"} name={compact ? "productLines" : "category"} />
        </label>
        {!compact && <label className="full-width" htmlFor={prefix + "message"}>Message
          <textarea id={prefix + "message"} name="message" rows={5} placeholder="Tell us about your company, product lines and distribution opportunity." required />
        </label>}
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button type="submit" className="button button-primary" disabled={status === "sending"}>
        {status === "sending" ? "Submitting…" : "Submit inquiry"}
      </button>
      <p className="form-note">By submitting, you are asking SCG to contact you regarding your inquiry.</p>
    </form>
  );
}
