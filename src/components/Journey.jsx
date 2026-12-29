import React, { useState } from "react";
import { Award, Briefcase, GraduationCap } from "lucide-react";
import { JOURNEY_ITEMS } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";

const FILTERS = [
  { id: "all", label: "All Milestones" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "achievement", label: "Achievements" },
];

const TYPE_META = {
  experience: { label: "Internship", Icon: Briefcase },
  education: { label: "Education", Icon: GraduationCap },
  achievement: { label: "Achievement", Icon: Award },
};

export default function Journey() {
  const [filter, setFilter] = useState("all");

  const items =
    filter === "all"
      ? JOURNEY_ITEMS
      : JOURNEY_ITEMS.filter((item) => item.type === filter);

  return (
    <section
      id="journey"
      className="section-band"
      aria-labelledby="journey-heading"
    >
      <div className="site-container">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            id="journey-heading"
            eyebrow="Experience & Journey"
            title="Academic foundation, internships, and leadership"
            description="Chronological record of verified engineering internships, technical leadership, and academic milestones."
          />

          <div
            className="mb-10 flex flex-wrap gap-2 lg:mb-12"
            role="tablist"
            aria-label="Filter journey milestones"
          >
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.id)}
                  className="min-h-[38px] rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors"
                  style={{
                    borderColor: active
                      ? "var(--accent-blue)"
                      : "var(--border-subtle)",
                    backgroundColor: active
                      ? "var(--accent-blue)"
                      : "var(--bg-subtle)",
                    color: active ? "#ffffff" : "var(--text-secondary)",
                  }}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <ol className="relative space-y-5 border-l pl-6 sm:pl-8" style={{ borderColor: "var(--border-strong)" }}>
          {items.map((item) => {
            const { label, Icon } = TYPE_META[item.type] || TYPE_META.experience;
            return (
              <li key={item.id} className="relative">
                <span
                  className="absolute -left-[35px] top-6 flex h-5 w-5 items-center justify-center rounded-full border sm:-left-[43px]"
                  style={{
                    borderColor: "var(--accent-cyan)",
                    backgroundColor: "var(--bg-canvas)",
                    color: "var(--accent-cyan)",
                  }}
                  aria-hidden="true"
                >
                  <span className="h-2 w-2 rounded-full bg-[var(--accent-cyan)]" />
                </span>

                <article className="surface-card surface-card-interactive p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className="font-mono-tech inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 text-[11px] font-medium"
                        style={{
                          borderColor: "var(--border-accent)",
                          backgroundColor: "var(--accent-tint)",
                          color: "var(--accent-cyan)",
                        }}
                      >
                        <Icon className="h-3 w-3" aria-hidden="true" />
                        {label}
                      </span>
                      <span
                        className="font-mono-tech text-xs"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {item.date}
                      </span>
                    </div>

                    {item.meta && (
                      <span
                        className="font-mono-tech rounded-md border px-2.5 py-0.5 text-xs font-semibold"
                        style={{
                          borderColor: "var(--border-subtle)",
                          backgroundColor: "var(--bg-subtle)",
                          color: "var(--text-primary)",
                        }}
                      >
                        {item.meta}
                      </span>
                    )}
                  </div>

                  <h3
                    className="font-display mt-3 text-lg font-semibold sm:text-xl"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="mt-1 text-sm font-medium"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {item.organization}
                  </p>
                  <p
                    className="mt-2.5 text-sm leading-relaxed"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {item.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono-tech rounded-md border px-2 py-0.5 text-[11px]"
                        style={{
                          borderColor: "var(--border-subtle)",
                          backgroundColor: "var(--bg-subtle)",
                          color: "var(--text-secondary)",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
