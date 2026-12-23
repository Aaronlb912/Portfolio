import React, { useEffect, useRef, useState } from "react";

const FORM_URL = "https://getform.io/f/fa7fe5ae-e77b-4c0e-b807-a6fca3cde8bd";

const REASONS = [
  ["full-time", "A full-time role"],
  ["contract", "Contract work"],
  ["freelance", "A freelance project"],
  ["hello", "Just saying hi"],
];

const ContactForm = () => {
  const [step, setStep] = useState(1);
  const [missing, setMissing] = useState("");
  const [form, setForm] = useState({ reason: "", message: "", name: "", email: "" });
  const formRef = useRef(null);
  const moved = useRef(false);

  useEffect(() => {
    if (moved.current) formRef.current.querySelector("select, input:not([type=hidden])").focus();
  }, [step]);

  const change = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
    setMissing("");
  };

  const go = (next) => {
    moved.current = true;
    setStep(next);
  };

  const next = () => {
    if (!form.reason || !form.message.trim()) {
      const field = form.reason ? "message" : "reason";
      setMissing(field);
      formRef.current.querySelector(`#${field}`).focus();
      return;
    }
    go(2);
  };

  const submit = (event) => {
    if (step === 1) {
      event.preventDefault();
      next();
    }
  };

  const error = (field, text) =>
    missing === field && (
      <p className="form-error" id={`${field}-error`} role="alert">
        {text}
      </p>
    );

  return (
    <form ref={formRef} className="form" method="POST" action={FORM_URL} onSubmit={submit}>
      {step === 1 ? (
        <>
          <label htmlFor="reason">What is it about?</label>
          <select
            id="reason"
            name="reason"
            required
            value={form.reason}
            onChange={change}
            aria-invalid={missing === "reason"}
            aria-describedby={missing === "reason" ? "reason-error" : undefined}
          >
            <option value="" disabled>
              Pick one
            </option>
            {REASONS.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          {error("reason", "Pick what this is about.")}
          <label htmlFor="message">Your message</label>
          <textarea
            id="message"
            name="message"
            required
            rows={4}
            value={form.message}
            onChange={change}
            aria-invalid={missing === "message"}
            aria-describedby={missing === "message" ? "message-error" : undefined}
          />
          {error("message", "Write a short message first.")}
          <button type="button" className="btn-primary" onClick={next}>
            Next
          </button>
        </>
      ) : (
        <>
          <input type="hidden" name="reason" value={form.reason} />
          <input type="hidden" name="message" value={form.message} />
          <label htmlFor="name">Your name</label>
          <input id="name" type="text" name="name" required autoComplete="name" value={form.name} onChange={change} />
          <label htmlFor="email">Your email</label>
          <input id="email" type="email" name="email" required autoComplete="email" value={form.email} onChange={change} />
          <div className="form-row">
            <button type="submit" className="btn-primary">
              Send message
            </button>
            <button type="button" className="btn-secondary" onClick={() => go(1)}>
              Back
            </button>
          </div>
        </>
      )}
    </form>
  );
};

export default ContactForm;
