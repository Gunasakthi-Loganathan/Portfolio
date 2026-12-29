import React from "react";

export default function SectionHeading({ eyebrow, title, description, id }) {
  return (
    <div className="mb-12 max-w-2xl reveal-item" data-reveal>
      <div className="mb-3 flex items-center gap-3">
        <span
          className="h-px w-6"
          style={{ backgroundColor: "var(--accent-blue)" }}
          aria-hidden="true"
        />
        <span
          className="font-mono-tech text-xs font-medium uppercase tracking-[0.18em]"
          style={{ color: "var(--accent-cyan)" }}
        >
          {eyebrow}
        </span>
      </div>
      <h2
        id={id}
        className="font-display text-3xl font-bold tracking-tight sm:text-4xl"
        style={{ color: "var(--text-primary)", letterSpacing: "-0.025em" }}
      >
        {title}
      </h2>
      {description && (
        <p
          className="mt-3 text-base leading-relaxed sm:text-[17px]"
          style={{ color: "var(--text-muted)" }}
        >
          {description}
        </p>
      )}
    </div>
  );
}
