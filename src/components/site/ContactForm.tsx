"use client";

import { useActionState } from "react";
import { submitContact, type ContactState } from "@/app/actions/public";

type L = Record<"name" | "email" | "phone" | "category" | "subject" | "message" | "send" | "sending" | "thanks" | "note" | "required", string>;

export default function ContactForm({ token, categories, labels }: { token: string; categories: string[]; labels: L }) {
  const [state, action, pending] = useActionState<ContactState, FormData>(submitContact, {});
  const f = state.fields ?? {};

  if (state.ok) {
    return (
      <div className="alert alert--ok" role="status">
        {labels.thanks}
      </div>
    );
  }

  return (
    <form action={action} noValidate={false}>
      <input type="hidden" name="token" value={token} />
      <div className="hp" aria-hidden="true">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="form-grid">
        <label className="field">
          <span>
            {labels.name} <abbr title={labels.required}>*</abbr>
          </span>
          <input className="input" name="name" required minLength={2} maxLength={120} autoComplete="name" defaultValue={f.name} />
        </label>
        <label className="field">
          <span>{labels.category}</span>
          <select className="select" name="category" defaultValue={f.category || categories[0]}>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>{labels.email}</span>
          <input className="input" type="email" name="email" maxLength={200} autoComplete="email" defaultValue={f.email} />
        </label>
        <label className="field">
          <span>{labels.phone}</span>
          <input className="input" type="tel" name="phone" maxLength={20} autoComplete="tel" inputMode="tel" defaultValue={f.phone} />
        </label>
        <label className="field span-2">
          <span>
            {labels.subject} <abbr title={labels.required}>*</abbr>
          </span>
          <input className="input" name="subject" required minLength={3} maxLength={200} defaultValue={f.subject} />
        </label>
        <label className="field span-2">
          <span>
            {labels.message} <abbr title={labels.required}>*</abbr>
          </span>
          <textarea className="textarea" name="message" required minLength={10} maxLength={5000} defaultValue={f.message} />
        </label>
      </div>
      {state.error && (
        <p className="alert" role="alert">
          {state.error}
        </p>
      )}
      <p className="form-note" style={{ marginTop: "1.25rem" }}>
        {labels.note}
      </p>
      <button className="btn" type="submit" disabled={pending} style={{ marginTop: "0.5rem" }}>
        {pending ? labels.sending : labels.send}
      </button>
    </form>
  );
}
