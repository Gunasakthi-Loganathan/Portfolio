import React from "react";
import { ABOUT_DATA } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="section-band" aria-labelledby="about-heading">
      <div className="site-container">
        <SectionHeading
          id="about-heading"
          eyebrow="About"
          title="Bridging machine learning rigor with product engineering"
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Lead + Snapshot Grid */}
          <div className="min-w-0 lg:col-span-5 reveal-item" data-reveal>
            <p
              className="text-lg font-medium leading-relaxed sm:text-xl"
              style={{ color: "var(--text-primary)" }}
            >
              {ABOUT_DATA.lead}
            </p>

            <p
              className="mt-4 text-sm leading-relaxed sm:text-base"
              style={{ color: "var(--text-muted)" }}
            >
              My focus is building software where intelligence is reliable in
              practice — combining clean data pipelines, thoughtful model
              evaluation, and interfaces designed around real human workflows.
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-3">
              {ABOUT_DATA.highlights.map((item) => (
                <div
                  key={item.label}
                  className="surface-card p-4"
                >
                  <dt
                    className="font-mono-tech text-[11px] uppercase tracking-wider"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {item.label}
                  </dt>
                  <dd
                    className="font-display mt-1.5 text-base font-semibold"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Structured Engineering Pillars */}
          <div className="flex min-w-0 flex-col gap-4 lg:col-span-7">
            {ABOUT_DATA.pillars.map((pillar, idx) => (
              <article
                key={pillar.index}
                className="surface-card surface-card-interactive reveal-item p-6"
                data-reveal
                style={{ transitionDelay: `${idx * 70}ms` }}
              >
                <div className="flex items-start gap-4">
                  <span
                    className="font-mono-tech mt-0.5 shrink-0 rounded-md border px-2.5 py-1 text-xs font-semibold"
                    style={{
                      borderColor: "var(--border-accent)",
                      backgroundColor: "var(--accent-tint)",
                      color: "var(--accent-cyan)",
                    }}
                  >
                    {pillar.index}
                  </span>
                  <div>
                    <h3
                      className="font-display text-lg font-semibold"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {pillar.title}
                    </h3>
                    <p
                      className="mt-2 text-sm leading-relaxed sm:text-[15px]"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {pillar.body}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
