import { useState } from "react";
import { siteContent } from "../data/site";

const initialState = {
  name: "",
  email: "",
  message: "",
};

export default function ContactPage() {
  const [form, setForm] = useState(initialState);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setForm(initialState);
  };

  return (
    <section className="page-shell">
      <div className="page-hero narrow">
        <p className="eyebrow">Contact</p>
        <h1>Questions about gear, sizing, or selling something back?</h1>
        <p>Reach out through this demo contact page or use the brand details below.</p>
      </div>

      <div className="form-layout">
        <div className="contact-stack">
          <div className="contact-block">
            <h2>Talk to RESPORT</h2>
            <a href={`tel:${siteContent.phone}`}>{siteContent.phone}</a>
            <a href={`mailto:${siteContent.email}`}>{siteContent.email}</a>
          </div>
          <div className="contact-block">
            <h2>Visit</h2>
            <p>{siteContent.address}</p>
          </div>
          <div className="contact-block">
            <h2>Social</h2>
            <a href={`https://instagram.com/${siteContent.social.slice(1)}`}>{siteContent.social}</a>
          </div>
        </div>

        <form
          className="form-panel"
          onSubmit={handleSubmit}
          onChange={(event) =>
            setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
          }
        >
          <label className="field">
            <span>Your name</span>
            <input name="name" value={form.name} required />
          </label>
          <label className="field">
            <span>Email</span>
            <input name="email" type="email" value={form.email} required />
          </label>
          <label className="field">
            <span>Message</span>
            <textarea name="message" rows="6" value={form.message} required />
          </label>
          <button className="button" type="submit">
            Send demo message
          </button>
          {submitted && <p className="success-note">Demo sent. A real site would deliver this.</p>}
        </form>
      </div>
    </section>
  );
}
