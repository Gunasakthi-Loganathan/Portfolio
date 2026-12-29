import React, { useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  FileDown,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";

const INITIAL_FORM = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [serverError, setServerError] = useState("");
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = "Please enter your name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = "Please provide a brief subject.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = "Please include at least 10 characters in your message.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status === "error" || status === "success") {
      setStatus("idle");
      setServerError("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");
    setServerError("");

    try {
      const response = await fetch(PROFILE.formspreeEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data?.errors?.[0]?.message ||
            "The form service could not accept your submission right now."
        );
      }

      setStatus("success");
      setForm(INITIAL_FORM);
    } catch (err) {
      setStatus("error");
      setServerError(
        err?.message ||
          "Unable to send message automatically. Please use direct email below."
      );
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const mailtoFallback = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    form.subject || "Portfolio Inquiry"
  )}&body=${encodeURIComponent(form.message || "")}`;

  return (
    <section
      id="contact"
      className="section-band"
      aria-labelledby="contact-heading"
    >
      <div className="site-container">
        <SectionHeading
          id="contact-heading"
          eyebrow="Contact"
          title="Let's build intelligent products together"
          description="Actively seeking 2026/2027 AI/ML engineering, Generative AI, Python, and Software Engineering internships or full-time opportunities."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Channels Column */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <div className="surface-card p-6">
              <h3
                className="font-display text-lg font-semibold"
                style={{ color: "var(--text-primary)" }}
              >
                Direct Channels
              </h3>
              <p
                className="mt-2 text-sm leading-relaxed"
                style={{ color: "var(--text-muted)" }}
              >
                Reach out directly for engineering interviews, research
                collaborations, or full-stack &amp; AI/ML product roles.
              </p>

              <div className="mt-6 space-y-3">
                <div
                  className="flex items-center justify-between gap-3 rounded-xl border p-3.5"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-subtle)",
                  }}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <Mail
                      className="h-4 w-4 shrink-0 text-[var(--accent-cyan)]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <div
                        className="font-mono-tech text-[10px] uppercase tracking-wider"
                        style={{ color: "var(--text-muted)" }}
                      >
                        Email
                      </div>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="block truncate text-sm font-medium hover:text-[var(--accent-cyan)]"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="flex h-9 shrink-0 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors hover:border-[var(--accent-cyan)]"
                    style={{
                      borderColor: "var(--border-subtle)",
                      color: "var(--text-secondary)",
                    }}
                    aria-label="Copy email address"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border p-3.5 transition-colors hover:border-[var(--accent-cyan)]"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-subtle)",
                  }}
                >
                  <div className="flex items-center gap-3">
                    <Linkedin
                      className="h-4 w-4 shrink-0 text-[var(--accent-cyan)]"
                      aria-hidden="true"
                    />
                    <div>
                      <div
                        className="font-mono-tech text-[10px] uppercase tracking-wider"
                        style={{ color: "var(--text-muted)" }}
                      >
                        LinkedIn
                      </div>
                      <div
                        className="text-sm font-medium"
                        style={{ color: "var(--text-primary)" }}
                      >
                        gunasakthi-loganathan
                      </div>
                    </div>
                  </div>
                  <ExternalLink
                    className="h-4 w-4 opacity-60"
                    style={{ color: "var(--text-muted)" }}
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border p-3.5 transition-colors hover:border-[var(--accent-cyan)]"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-subtle)",
                  }}
                >
                  <div className="flex items-center gap-3">
                    <Github
                      className="h-4 w-4 shrink-0 text-[var(--accent-cyan)]"
                      aria-hidden="true"
                    />
                    <div>
                      <div
                        className="font-mono-tech text-[10px] uppercase tracking-wider"
                        style={{ color: "var(--text-muted)" }}
                      >
                        GitHub
                      </div>
                      <div
                        className="text-sm font-medium"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {PROFILE.githubUsername}
                      </div>
                    </div>
                  </div>
                  <ExternalLink
                    className="h-4 w-4 opacity-60"
                    style={{ color: "var(--text-muted)" }}
                    aria-hidden="true"
                  />
                </a>

                <div
                  className="flex items-center gap-3 rounded-xl border p-3.5"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-subtle)",
                  }}
                >
                  <MapPin
                    className="h-4 w-4 shrink-0 text-[var(--accent-cyan)]"
                    aria-hidden="true"
                  />
                  <div>
                    <div
                      className="font-mono-tech text-[10px] uppercase tracking-wider"
                      style={{ color: "var(--text-muted)" }}
                    >
                      Location
                    </div>
                    <div
                      className="text-sm font-medium"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {PROFILE.location}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 border-t pt-5" style={{ borderColor: "var(--border-subtle)" }}>
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFilename}
                  className="btn-secondary-ui w-full"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  <span>Download Full Resume (PDF)</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="min-w-0 lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="surface-card p-6 sm:p-8"
              aria-label="Send a message"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={form.name}
                    onChange={handleChange("name")}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "err-name" : undefined}
                    className="min-h-[44px] w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[var(--accent-cyan)]"
                    style={{
                      borderColor: errors.name
                        ? "#f87171"
                        : "var(--border-strong)",
                      backgroundColor: "var(--bg-elevated)",
                      color: "var(--text-primary)",
                    }}
                  />
                  {errors.name && (
                    <p
                      id="err-name"
                      role="alert"
                      className="mt-1.5 text-xs text-red-400"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={form.email}
                    onChange={handleChange("email")}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "err-email" : undefined}
                    className="min-h-[44px] w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[var(--accent-cyan)]"
                    style={{
                      borderColor: errors.email
                        ? "#f87171"
                        : "var(--border-strong)",
                      backgroundColor: "var(--bg-elevated)",
                      color: "var(--text-primary)",
                    }}
                  />
                  {errors.email && (
                    <p
                      id="err-email"
                      role="alert"
                      className="mt-1.5 text-xs text-red-400"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  autoComplete="off"
                  required
                  value={form.subject}
                  onChange={handleChange("subject")}
                  placeholder="Internship / Role / Project collaboration"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "err-subject" : undefined}
                  className="min-h-[44px] w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[var(--accent-cyan)]"
                  style={{
                    borderColor: errors.subject
                      ? "#f87171"
                      : "var(--border-strong)",
                    backgroundColor: "var(--bg-elevated)",
                    color: "var(--text-primary)",
                  }}
                />
                {errors.subject && (
                  <p
                    id="err-subject"
                    role="alert"
                    className="mt-1.5 text-xs text-red-400"
                  >
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleChange("message")}
                  placeholder="Share details about the opportunity, team, or technical problem..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "err-message" : undefined}
                  className="w-full rounded-xl border px-3.5 py-3 text-sm outline-none transition-colors focus:border-[var(--accent-cyan)]"
                  style={{
                    borderColor: errors.message
                      ? "#f87171"
                      : "var(--border-strong)",
                    backgroundColor: "var(--bg-elevated)",
                    color: "var(--text-primary)",
                  }}
                />
                {errors.message && (
                  <p
                    id="err-message"
                    role="alert"
                    className="mt-1.5 text-xs text-red-400"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              {status === "success" && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border p-3.5 text-sm"
                  style={{
                    borderColor: "rgba(52, 211, 153, 0.4)",
                    backgroundColor: "rgba(16, 185, 129, 0.1)",
                    color: "var(--text-primary)",
                  }}
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>
                    Message sent successfully. Thank you for reaching out — I will
                    respond shortly.
                  </span>
                </div>
              )}

              {status === "error" && (
                <div
                  role="alert"
                  className="mt-5 flex flex-col gap-2 rounded-xl border p-3.5 text-sm"
                  style={{
                    borderColor: "rgba(248, 113, 113, 0.45)",
                    backgroundColor: "rgba(239, 68, 68, 0.1)",
                    color: "var(--text-primary)",
                  }}
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-red-400"
                      aria-hidden="true"
                    />
                    <span>{serverError}</span>
                  </div>
                  <a
                    href={mailtoFallback}
                    className="font-medium underline underline-offset-4 hover:text-[var(--accent-cyan)]"
                  >
                    Open pre-filled email to {PROFILE.email}
                  </a>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="btn-primary-ui disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

                <span
                  className="font-mono-tech text-[11px]"
                  style={{ color: "var(--text-muted)" }}
                >
                  Typical response within 24 hours
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
