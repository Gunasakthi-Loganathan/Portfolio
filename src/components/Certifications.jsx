import React from "react";
import { BadgeCheck } from "lucide-react";
import { CERTIFICATIONS } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="section-band"
      aria-labelledby="certifications-heading"
    >
      <div className="site-container">
        <SectionHeading
          id="certifications-heading"
          eyebrow="Certifications"
          title="Verified technical credentials"
          description="Industry and academic certifications validating machine learning, SQL, Python, and software engineering foundations."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => (
            <article
              key={cert.id}
              className="surface-card surface-card-interactive reveal-item flex flex-col justify-between p-6"
              data-reveal
              style={{ transitionDelay: `${idx * 60}ms` }}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span
                    className="font-mono-tech text-xs font-semibold uppercase tracking-wider"
                    style={{ color: "var(--accent-cyan)" }}
                  >
                    {cert.issuer}
                  </span>
                  <span
                    className="font-mono-tech rounded-md border px-2 py-0.5 text-[11px]"
                    style={{
                      borderColor: "var(--border-subtle)",
                      backgroundColor: "var(--bg-subtle)",
                      color: "var(--text-muted)",
                    }}
                  >
                    {cert.date}
                  </span>
                </div>

                <h3
                  className="font-display mt-3 text-lg font-semibold leading-snug"
                  style={{ color: "var(--text-primary)" }}
                >
                  {cert.title}
                </h3>

                <p
                  className="mt-2.5 text-sm leading-relaxed"
                  style={{ color: "var(--text-muted)" }}
                >
                  {cert.detail}
                </p>
              </div>

              <div
                className="mt-5 flex items-center gap-2 border-t pt-4 text-xs font-medium"
                style={{
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-secondary)",
                }}
              >
                <BadgeCheck
                  className="h-4 w-4 shrink-0 text-emerald-400"
                  aria-hidden="true"
                />
                <span>Credential verified on resume</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
