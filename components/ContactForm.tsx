"use client";

import { useState, type FormEvent } from "react";

const businessTypes = ["Restaurant or cafe", "Plumber, electrician or other trade", "Other"];

/**
 * There is no form backend yet, so submitting opens the visitor's email app
 * with their details filled in. Nothing is sent until they press send there.
 */
export default function ContactForm({ email }: { email: string }) {
  const [error, setError] = useState<string | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("business") ?? "").trim();
    const contact = String(form.get("contact") ?? "").trim();

    if (!name || !contact) {
      setError("Add your business name and an email or phone number so we can reply.");
      return;
    }
    setError(null);

    const lines = [
      `Business name: ${name}`,
      `Type: ${String(form.get("type") ?? "")}`,
      `City: ${String(form.get("city") ?? "").trim()}`,
      `Email or phone: ${contact}`,
      `Google listing link: ${String(form.get("listing") ?? "").trim()}`,
      "",
      String(form.get("message") ?? "").trim(),
    ];
    const subject = `Free mockup request: ${name}`;
    const href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    window.location.href = href;
  }

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      <div className="field-row">
        <div className="field">
          <label htmlFor="business">Business name</label>
          <input id="business" name="business" type="text" autoComplete="organization" required />
        </div>
        <div className="field">
          <label htmlFor="type">Type of business</label>
          <select id="type" name="type" defaultValue={businessTypes[0]}>
            {businessTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="city">City</label>
          <input id="city" name="city" type="text" autoComplete="address-level2" />
        </div>
        <div className="field">
          <label htmlFor="contact-value">Email or phone</label>
          <input id="contact-value" name="contact" type="text" autoComplete="email" required />
        </div>
      </div>

      <div className="field">
        <label htmlFor="listing">Google listing link (optional)</label>
        <input id="listing" name="listing" type="url" inputMode="url" placeholder="https://" />
      </div>

      <div className="field">
        <label htmlFor="message">Anything else? (optional)</label>
        <textarea id="message" name="message" rows={3} />
      </div>

      {error ? (
        <p className="form-error" role="alert">
          {error}
        </p>
      ) : null}

      <div className="form-actions">
        <button type="submit" className="button on-signal">
          Request my free mockup
        </button>
        <p className="form-note">Opens your email app with these details filled in. Nothing is sent until you press send there.</p>
      </div>
    </form>
  );
}
