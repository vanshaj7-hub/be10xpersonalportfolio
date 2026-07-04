"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { AnimateIn } from "@/components/ui/AnimateIn";

interface FormState {
  name: string;
  email: string;
  message: string;
}

const initialState: FormState = { name: "", email: "", message: "" };

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    if (!formspreeId) {
      setStatus("error");
      setErrorMessage(
        "Contact form is not configured. Set NEXT_PUBLIC_FORMSPREE_ID or email directly.",
      );
      return;
    }

    try {
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      });

      if (response.ok) {
        setStatus("success");
        setForm(initialState);
      } else {
        throw new Error("Submission failed");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Something went wrong. Please try again or email directly.");
    }
  }

  function handleClear() {
    setForm(initialState);
    setStatus("idle");
    setErrorMessage("");
  }

  return (
    <AnimateIn variant="fade-up" delay={150} duration={650}>
      <div className="rounded-2xl border border-border/60 bg-white p-6 shadow-sm">
        <h2 className="mb-6 text-xl font-bold text-navy">Send a Message</h2>

        {status === "success" ? (
          <div
            className="rounded-lg bg-teal-light p-4 text-sm text-teal"
            role="status"
          >
            Thank you! Your message has been sent. I&apos;ll get back to you soon.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label
                htmlFor="name"
                className="mb-1.5 block text-sm font-medium text-navy"
              >
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground transition-colors focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-medium text-navy"
              >
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground transition-colors focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-1.5 block text-sm font-medium text-navy"
              >
                Your Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full resize-y rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground transition-colors focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
              />
            </div>

            {status === "error" && (
              <p className="text-sm text-red-600" role="alert">
                {errorMessage}
              </p>
            )}

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button type="submit" disabled={status === "loading"}>
                {status === "loading" ? "Sending..." : "Send Message"}
              </Button>
              <Button type="button" variant="secondary" onClick={handleClear}>
                Clear Form
              </Button>
            </div>
          </form>
        )}
      </div>
    </AnimateIn>
  );
}
