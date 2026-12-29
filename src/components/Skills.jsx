import React, { useState } from "react";
import { Cpu, Code2, Globe, Wrench } from "lucide-react";
import { SKILL_CATEGORIES } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";

const CATEGORY_ICONS = {
  "ai-ml": Cpu,
  programming: Code2,
  web: Globe,
  tools: Wrench,
};

export default function Skills() {
  const [selectedId, setSelectedId] = useState("all");

  const visibleCategories =
    selectedId === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedId);

  return (
    <section
      id="skills"
      className="section-band"
      aria-labelledby="skills-heading"
    >
      <div className="site-container">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            id="skills-heading"
            eyebrow="Technical Expertise"
            title="Capabilities across AI, software, and web systems"
            description="Organized around production workflows, research foundations, and engineering tools used across shipped projects."
          />

          {/* Interactive Category Filter */}
          <div
            className="mb-10 flex flex-wrap gap-2 lg:mb-12"
            role="tablist"
            aria-label="Filter technical expertise by domain"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedId === "all"}
              onClick={() => setSelectedId("all")}
              className="min-h-[38px] rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors"
              style={{
                borderColor:
                  selectedId === "all"
                    ? "var(--accent-blue)"
                    : "var(--border-subtle)",
                backgroundColor:
                  selectedId === "all" ? "var(--accent-blue)" : "var(--bg-subtle)",
                color: selectedId === "all" ? "#ffffff" : "var(--text-secondary)",
              }}
            >
              All Domains
            </button>
            {SKILL_CATEGORIES.map((cat) => {
              const active = selectedId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedId(cat.id)}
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
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`grid grid-cols-1 gap-6 ${
            selectedId === "all" ? "lg:grid-cols-3" : ""
          }`}
        >
          {visibleCategories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] || Cpu;
            return (
              <article
                key={category.id}
                className={`surface-card min-w-0 p-6 sm:p-7 ${
                  category.id === "ai-ml" && selectedId === "all"
                    ? "lg:col-span-3"
                    : ""
                }`}
              >
                <div className="flex items-start justify-between gap-4 border-b pb-5" style={{ borderColor: "var(--border-subtle)" }}>
                  <div className="flex items-center gap-3.5">
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border"
                      style={{
                        borderColor: "var(--border-accent)",
                        backgroundColor: "var(--accent-tint)",
                        color: "var(--accent-cyan)",
                      }}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3
                        className="font-display text-lg font-semibold"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {category.label}
                      </h3>
                      <p
                        className="mt-0.5 text-xs sm:text-sm"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {category.summary}
                      </p>
                    </div>
                  </div>

                  <span
                    className="font-mono-tech hidden shrink-0 text-[11px] sm:inline-block"
                    style={{ color: "var(--text-muted)" }}
                  >
                    0{idx + 1}
                  </span>
                </div>

                <div
                  className={`mt-5 grid gap-5 ${
                    category.groups.length > 1 ? "sm:grid-cols-3" : "grid-cols-1"
                  }`}
                >
                  {category.groups.map((group) => (
                    <div key={group.title}>
                      <h4
                        className="font-mono-tech mb-3 text-[11px] uppercase tracking-[0.14em]"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {group.title}
                      </h4>
                      <ul className="flex flex-wrap gap-2">
                        {group.items.map((skill) => (
                          <li
                            key={skill.name}
                            className="group inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs transition-colors hover:border-[var(--accent-cyan)]"
                            style={{
                              borderColor: "var(--border-subtle)",
                              backgroundColor: "var(--bg-subtle)",
                            }}
                          >
                            <span
                              className="font-medium"
                              style={{ color: "var(--text-primary)" }}
                            >
                              {skill.name}
                            </span>
                            <span
                              className="font-mono-tech text-[10px]"
                              style={{ color: "var(--text-muted)" }}
                            >
                              {skill.tier}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
