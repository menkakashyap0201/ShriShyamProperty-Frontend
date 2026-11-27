"use client";

import { useState } from "react";
import { CheckIcon } from "./Icons";
import { sendEmail } from "@/lib/sendEmail";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "done">("idle");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setState("error");
      return;
    }
    // Subscriber email is mailed to SITE.email (see lib/sendEmail.ts)
    await sendEmail({ Subscriber_email: email, _replyto: email }, "New newsletter subscriber");
    setState("done");
    setEmail("");
  };

  return (
    <form onSubmit={submit} noValidate className="mx-auto w-full max-w-lg">
      <div className="flex overflow-hidden rounded-xl bg-white p-1.5 shadow-soft">
        <input
          type="email"
          inputMode="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setState("idle");
          }}
          placeholder="Your email"
          className="min-w-0 flex-1 bg-transparent px-4 text-sm text-ink outline-none placeholder:text-ink-muted"
        />
        <button type="submit" className="btn-primary !rounded-lg !px-6 !py-3">
          Subscribe
        </button>
      </div>
      {state === "error" && (
        <p className="mt-2 text-xs text-red-300">Please enter a valid email address.</p>
      )}
      {state === "done" && (
        <p className="mt-2 flex items-center justify-center gap-1.5 text-xs text-emerald-300">
          <CheckIcon width={14} height={14} /> Thanks for subscribing!
        </p>
      )}
    </form>
  );
}
