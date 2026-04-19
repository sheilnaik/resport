import { useState } from "react";

const initialState = {
  name: "",
  email: "",
  sport: "Soccer",
  item: "",
};

export default function SellGearPage() {
  const [form, setForm] = useState(initialState);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setForm(initialState);
  };

  return (
    <section className="page-shell">
      <div className="page-hero narrow">
        <p className="eyebrow">Sell your gear</p>
        <h1>Give equipment another season.</h1>
        <p>
          This form is part of the class demo. It shows how families could submit used gear for the
          RESPORT team to review, clean, and relist.
        </p>
      </div>

      <div className="form-layout">
        <div>
          <h2>What to send in</h2>
          <p>
            Cleats, bats, helmets, skates, pads, gloves, and other gear that still has useful life
            left. Clean items are helpful, but the RESPORT team handles the refresh process too.
          </p>
        </div>

        <form className="form-panel" onSubmit={handleSubmit}>
          <label className="field">
            <span>Your name</span>
            <input name="name" value={form.name} onChange={handleChange} required />
          </label>
          <label className="field">
            <span>Email</span>
            <input name="email" type="email" value={form.email} onChange={handleChange} required />
          </label>
          <label className="field">
            <span>Sport</span>
            <select name="sport" value={form.sport} onChange={handleChange}>
              <option>Soccer</option>
              <option>Baseball</option>
              <option>Basketball</option>
              <option>Football</option>
              <option>Hockey</option>
              <option>Cricket</option>
            </select>
          </label>
          <label className="field">
            <span>Item details</span>
            <textarea
              name="item"
              rows="5"
              value={form.item}
              onChange={handleChange}
              placeholder="Example: youth soccer cleats, size 5, gently used."
              required
            />
          </label>
          <button className="button" type="submit">
            Submit demo form
          </button>
          {submitted && <p className="success-note">Demo submitted. A real site would save this.</p>}
        </form>
      </div>
    </section>
  );
}
