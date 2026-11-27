"use client";

import { useState } from "react";
import { CheckIcon, SendIcon } from "./Icons";
import { sendEmail } from "@/lib/sendEmail";
import { SITE, mailtoLink } from "@/lib/site";

interface FormState {
  name: string;
  email: string;
  interest: string;
  message: string;
}

type Errors = Partial<Record<keyof FormState, string>>;

const initial: FormState = {
  name: "",
  email: "",
  interest: "Book a Site Visit",
  message: "",
};

const interests = ["Book a Site Visit", "Industrial Plot", "Residential Plot", "Commercial Land", "Ask A Question"];

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [sendError, setSendError] = useState(false);

  const set = (k: keyof FormState, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const validate = (): Errors => {
    const e: Errors = {};
    if (form.name.trim().length < 2) e.name = "Please enter your name";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email";
    if (form.message.trim().length < 10) e.message = "Message must be at least 10 characters";
    return e;
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    setLoading(true);
    setSendError(false);

    const result = await sendEmail(
      {
        Name: form.name,
        Email: form.email,
        Interested_in: form.interest,
        Message: form.message,
        _replyto: form.email,
      },
      `New enquiry from ${form.name} — ${form.interest}`
    );

    setLoading(false);
    if (result === "sent") setSent(true);
    else setSendError(true);
  };

  if (sent) {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
        <span className="grid h-20 w-20 animate-float place-items-center rounded-full bg-brand-gradient text-white shadow-glow">
          <CheckIcon width={36} height={36} />
        </span>
        <h3 className="mt-6 text-2xl font-extrabold text-ink">Message sent!</h3>
        <p className="mt-2 max-w-xs text-sm text-ink-muted">
          Thank you {form.name.split(" ")[0]}, our land expert will reply to {form.email} within 24 hours.
        </p>
        <button
          className="btn-primary mt-8"
          onClick={() => {
            setForm(initial);
            setSent(false);
            setSendError(false);
          }}
        >
          Send another message
        </button>
      </div>
    );
  }

  const field = (k: keyof FormState) =>
    `input ${errors[k] ? "!border-primary !bg-white" : ""}`;

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <p className="rounded-xl bg-primary-50 px-4 py-3 text-xs font-medium text-primary">
        Your message goes straight to <span className="[overflow-wrap:anywhere] font-bold">{SITE.email}</span>
      </p>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-xs font-bold text-ink-soft">Full name</label>
          <input
            autoComplete="name"
            className={field("name")}
            placeholder="Your full name"
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
          />
          {errors.name && <p className="mt-1.5 text-xs text-primary">{errors.name}</p>}
        </div>
        <div>
          <label className="mb-2 block text-xs font-bold text-ink-soft">Email</label>
          <input
            type="email"
            inputMode="email"
            autoComplete="email"
            className={field("email")}
            placeholder="you@email.com"
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
          />
          {errors.email && <p className="mt-1.5 text-xs text-primary">{errors.email}</p>}
        </div>
      </div>

      {/*
        FUTURE PHONE FIELD — to add a phone number later, uncomment this block,
        add `phone: string` / `phone: ""` back to FormState/initial, add a phone
        check in validate(), and add `Phone: form.phone` to the sendEmail(...) fields.

        <div>
          <label className="mb-2 block text-xs font-bold text-ink-soft">Phone (optional)</label>
          <input
            type="tel"
            inputMode="tel"
            className={field("phone")}
            placeholder="+91 XXXXX XXXXX"
            value={form.phone}
            onChange={(e) => set("phone", e.target.value)}
          />
        </div>
      */}

      <div>
        <label className="mb-2 block text-xs font-bold text-ink-soft">I am interested in</label>
        <div className="flex flex-wrap gap-2">
          {interests.map((i) => (
            <button
              type="button"
              key={i}
              onClick={() => set("interest", i)}
              className={`rounded-xl px-4 py-2.5 text-xs font-bold transition active:scale-95 ${
                form.interest === i
                  ? "bg-brand-gradient text-white shadow-glow"
                  : "bg-mist-100 text-ink-soft hover:bg-mist-200"
              }`}
            >
              {i}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="mb-2 block text-xs font-bold text-ink-soft">Message</label>
        <textarea
          rows={5}
          className={field("message")}
          placeholder="Tell us the plot size / plot number you are looking for..."
          value={form.message}
          onChange={(e) => set("message", e.target.value)}
        />
        {errors.message && <p className="mt-1.5 text-xs text-primary">{errors.message}</p>}
      </div>

      {sendError && (
        <p className="rounded-xl bg-primary-50 px-4 py-3 text-xs font-medium text-primary">
          Your message could not be sent. Please try again, or email us directly at{" "}
          <a
            className="font-bold underline"
            href={mailtoLink(`Enquiry from ${form.name}`, form.message)}
          >
            {SITE.email}
          </a>
        </p>
      )}

      <button type="submit" disabled={loading} className="btn-gradient w-full !py-4 disabled:opacity-70">
        {loading ? (
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
        ) : (
          <>
            Send Message <SendIcon width={18} height={18} />
          </>
        )}
      </button>
    </form>
  );
}