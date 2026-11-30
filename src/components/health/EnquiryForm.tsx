"use client";

import { useState, type FormEvent } from "react";
import { CATEGORIES } from "@/data/health";

export function EnquiryForm() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <div className="h4-form-done" role="status">
        <p className="h4-kicker">Demo form</p>
        <h3>Thanks. This is a preview form.</h3>
        <p>
          This form is a preview while bookings are being set up, so nothing left this page. Online bookings and a
          contact address will be added here soon.
        </p>
        <button type="button" className="h4-btn h4-btn-line" onClick={() => setSent(false)}>
          Back to the form
        </button>
      </div>
    );
  }

  return (
    <form className="h4-form" onSubmit={onSubmit}>
      <div className="h4-field-row">
        <label className="h4-field">
          <span>Full name</span>
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label className="h4-field">
          <span>Email</span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
      </div>
      <div className="h4-field-row">
        <label className="h4-field">
          <span>Phone (optional)</span>
          <input name="phone" type="tel" autoComplete="tel" />
        </label>
        <label className="h4-field">
          <span>I&apos;m interested in</span>
          <select name="topic" defaultValue="assessment">
            <option value="assessment">A one-on-one assessment</option>
            <option value="membership">Membership &amp; video library</option>
            {CATEGORIES.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
            <option value="other">Something else</option>
          </select>
        </label>
      </div>
      <label className="h4-field">
        <span>How can Anele help?</span>
        <textarea name="message" rows={5} required />
      </label>
      <label className="h4-check">
        <input type="checkbox" required />
        <span>I understand this is a general enquiry, not a medical consultation.</span>
      </label>
      <div className="h4-form-actions">
        <button type="submit" className="h4-btn h4-btn-blue">
          Send enquiry <small>(demo)</small>
        </button>
        <p className="h4-hint">Demo: submitting does not send anything yet.</p>
      </div>
    </form>
  );
}
