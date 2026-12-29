import React from "react";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "../data/portfolioData";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      className="relative z-10 border-t py-12"
      style={{
        borderColor: "var(--border-subtle)",
        backgroundColor: "var(--bg-elevated)",
      }}
    >
      <div className="site-container">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-3">
              <span
                className="font-display flex h-9 w-9 items-center justify-center rounded-lg border text-sm font-bold"
                style={{
                  borderColor: "var(--border-accent)",
                  backgroundColor: "var(--accent-tint)",
                  color: "var(--text-primary)",
                }}
              >
                {PROFILE.initials}
              </span>
              <div>
                <div
                  className="font-display text-base font-semibold"
                  style={{ color: "var(--text-primary)" }}
                >
                  {PROFILE.name}
                </div>
                <div
                  className="text-xs"
                  style={{ color: "var(--text-muted)" }}
                >
                  {PROFILE.title}
                </div>
              </div>
            </div>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium"
            style={{ color: "var(--text-muted)" }}
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="transition-colors hover:text-[var(--text-primary)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex h-10 w-10 items-center justify-center rounded-lg border transition-colors hover:border-[var(--accent-cyan)]"
              style={{
                borderColor: "var(--border-subtle)",
                color: "var(--text-secondary)",
              }}
              aria-label="Email Gunasakthi Loganathan"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-lg border transition-colors hover:border-[var(--accent-cyan)]"
              style={{
                borderColor: "var(--border-subtle)",
                color: "var(--text-secondary)",
              }}
              aria-label="LinkedIn profile"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-lg border transition-colors hover:border-[var(--accent-cyan)]"
              style={{
                borderColor: "var(--border-subtle)",
                color: "var(--text-secondary)",
              }}
              aria-label="GitHub profile"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="ml-2 inline-flex h-10 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors hover:border-[var(--accent-cyan)]"
              style={{
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
              }}
              aria-label="Back to top"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div
          className="mt-8 flex flex-col items-start justify-between gap-2 border-t pt-6 text-xs sm:flex-row sm:items-center"
          style={{
            borderColor: "var(--border-subtle)",
            color: "var(--text-muted)",
          }}
        >
          <span>© 2026 {PROFILE.name}. All rights reserved.</span>
          <span className="font-mono-tech">
            Engineered with React · Vite · Accessible Design System
          </span>
        </div>
      </div>
    </footer>
  );
}
