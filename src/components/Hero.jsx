import React, { useState } from "react";
import {
  ArrowRight,
  ExternalLink,
  FileDown,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Maximize2,
} from "lucide-react";
import { PROFILE } from "../data/portfolioData";

const SYSTEM_MODES = [
  {
    id: "fl",
    label: "Fed. ML",
    title: "Decentralized Client Aggregation",
    summary:
      "Edge sensor nodes compute local gradient updates while raw user telemetry stays on-device.",
    nodes: [
      { id: "c1", label: "Node A · Edge", x: 56, y: 54 },
      { id: "c2", label: "Node B · Edge", x: 56, y: 132 },
      { id: "c3", label: "Node C · Edge", x: 56, y: 210 },
      { id: "agg", label: "FedAvg Server", x: 240, y: 132, core: true },
      { id: "inf", label: "Global Model", x: 382, y: 132 },
    ],
    edges: [
      [56, 54, 240, 132],
      [56, 132, 240, 132],
      [56, 210, 240, 132],
      [240, 132, 382, 132],
    ],
    telemetry: ["Privacy-Preserving", "In Active Build"],
  },
  {
    id: "ocr",
    label: "ROCT",
    title: "ROCT Studio · Vision & Layout",
    summary:
      "Gemini Vision & shape extraction with offline Tesseract.js fallback, layout engine, and vector jsPDF export.",
    nodes: [
      { id: "img", label: "Image / Crop", x: 56, y: 80 },
      { id: "pre", label: "Offline OCR", x: 56, y: 184 },
      { id: "tess", label: "Gemini Vision", x: 216, y: 132, core: true },
      { id: "llm", label: "Layout Engine", x: 376, y: 80 },
      { id: "eval", label: "SVG + jsPDF", x: 376, y: 184 },
    ],
    edges: [
      [56, 80, 216, 132],
      [56, 184, 216, 132],
      [216, 132, 376, 80],
      [216, 132, 376, 184],
    ],
    telemetry: ["Live on Vercel", "32 JS + 13 Py Tests"],
  },
  {
    id: "sec",
    label: "SafeHex",
    title: "SafeHex Target & CVSS Flow",
    summary:
      "Pre-scan authorization gate blocking unauthorized public hosts before CVSS classification.",
    nodes: [
      { id: "tgt", label: "Target URI", x: 56, y: 132 },
      { id: "gate", label: "Policy Gate", x: 212, y: 132, core: true },
      { id: "cvss", label: "CVSS Classifier", x: 374, y: 74 },
      { id: "csv", label: "CSV Audit", x: 374, y: 190 },
    ],
    edges: [
      [56, 132, 212, 132],
      [212, 132, 374, 74],
      [212, 132, 374, 190],
    ],
    telemetry: ["TypeScript + Convex", "Live on Vercel"],
  },
];

export default function Hero({ onOpenProfileModal }) {
  const [activeModeId, setActiveModeId] = useState("fl");
  const activeMode =
    SYSTEM_MODES.find((m) => m.id === activeModeId) || SYSTEM_MODES[0];

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="top"
      className="section-band section-band-first relative pb-20 pt-10 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Left Column */}
          <div className="min-w-0 lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
              <span
                className="font-mono-tech uppercase tracking-[0.16em]"
                style={{ color: "var(--accent-cyan)" }}
              >
                {PROFILE.name}
              </span>
              <span style={{ color: "var(--border-strong)" }} aria-hidden="true">
                /
              </span>
              <span
                className="font-mono-tech"
                style={{ color: "var(--text-muted)" }}
              >
                AI/ML Engineer · Software Developer · 2027 Batch
              </span>
            </div>

            <h1
              className="font-display text-4xl font-bold leading-[1.04] tracking-tight sm:text-5xl lg:text-[3.75rem]"
              style={{ color: "var(--text-primary)", letterSpacing: "-0.035em" }}
            >
              Engineering Intelligence.{" "}
              <span style={{ color: "var(--accent-display)" }}>
                Building What&apos;s Next.
              </span>
            </h1>

            <p
              className="mt-6 max-w-xl text-base leading-relaxed sm:text-lg"
              style={{ color: "var(--text-secondary)" }}
            >
              {PROFILE.intro}
            </p>

            {/* Recruiter quick-scan metadata */}
            <div
              className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm"
              style={{ color: "var(--text-muted)" }}
            >
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[var(--accent-cyan)]" aria-hidden="true" />
                {PROFILE.location}
              </span>
              <span className="font-mono-tech text-xs">
                B.E. CSE (AI &amp; ML) · CGPA {PROFILE.cgpa}
              </span>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSection("projects")}
                className="btn-primary-ui"
              >
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFilename}
                className="btn-secondary-ui"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="btn-ghost-ui"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Contact Me</span>
              </button>
            </div>

            {/* Direct Professional Links */}
            <div className="mt-7 flex flex-wrap items-center gap-4 border-t pt-6" style={{ borderColor: "var(--border-subtle)" }}>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-[var(--accent-cyan)]"
                style={{ color: "var(--text-secondary)" }}
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-[var(--accent-cyan)]"
                style={{ color: "var(--text-secondary)" }}
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-[var(--accent-cyan)]"
                style={{ color: "var(--text-muted)" }}
              >
                <span>Preview Resume PDF</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Engineer Profile Dossier + Interactive Architecture Topology */}
          <div className="min-w-0 lg:col-span-5">
            <div className="surface-card overflow-hidden p-5 sm:p-6">
              {/* Identity Strip */}
              <div
                className="flex items-center justify-between gap-4 border-b pb-5"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={onOpenProfileModal}
                    className="group relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border transition-transform hover:scale-[1.03]"
                    style={{ borderColor: "var(--border-strong)" }}
                    aria-label="Inspect profile portrait"
                  >
                    <picture>
                      <source
                        srcSet={`${import.meta.env.BASE_URL}profile.webp`}
                        type="image/webp"
                      />
                      <img
                        src={PROFILE.profileImage}
                        alt="Portrait of Gunasakthi Loganathan"
                        className="h-full w-full object-cover object-top"
                        width="64"
                        height="64"
                      />
                    </picture>
                    <span
                      className="absolute bottom-1 right-1 flex h-5 w-5 items-center justify-center rounded-md bg-slate-950/75 text-white opacity-0 transition-opacity group-hover:opacity-100"
                      aria-hidden="true"
                    >
                      <Maximize2 className="h-3 w-3" />
                    </span>
                  </button>

                  <div>
                    <div
                      className="font-display text-base font-semibold"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {PROFILE.name}
                    </div>
                    <div
                      className="mt-0.5 text-xs leading-snug"
                      style={{ color: "var(--text-muted)" }}
                    >
                      AI/ML · Generative AI · Full-Stack
                    </div>
                    <div
                      className="font-mono-tech mt-1.5 inline-flex items-center gap-1.5 text-[11px]"
                      style={{ color: "var(--accent-cyan)" }}
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                        aria-hidden="true"
                      />
                      Open to 2026/2027 SWE &amp; AI/ML Roles
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive System Topology Switcher */}
              <div className="mt-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="font-mono-tech text-[11px] uppercase tracking-[0.14em]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Systems Blueprint
                  </span>
                  <div
                    className="inline-flex shrink-0 rounded-lg border p-0.5"
                    style={{
                      borderColor: "var(--border-subtle)",
                      backgroundColor: "var(--bg-subtle)",
                    }}
                    role="tablist"
                    aria-label="Engineering architecture previews"
                  >
                    {SYSTEM_MODES.map((mode) => {
                      const active = mode.id === activeMode.id;
                      return (
                        <button
                          key={mode.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActiveModeId(mode.id)}
                          className="whitespace-nowrap rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors"
                          style={{
                            backgroundColor: active
                              ? "var(--accent-blue)"
                              : "transparent",
                            color: active ? "#ffffff" : "var(--text-muted)",
                          }}
                        >
                          {mode.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Interactive SVG Topology Canvas */}
                <div
                  className="mt-3 rounded-xl border p-3"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-elevated)",
                  }}
                >
                  <svg
                    viewBox="0 0 440 250"
                    className="h-auto w-full"
                    role="img"
                    aria-label={`${activeMode.title} architecture diagram`}
                  >
                    <defs>
                      <linearGradient id="edgeFlow" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.45" />
                        <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.85" />
                      </linearGradient>
                    </defs>

                    {activeMode.edges.map(([x1, y1, x2, y2], idx) => (
                      <g key={`${activeMode.id}-edge-${idx}`}>
                        <line
                          x1={x1}
                          y1={y1}
                          x2={x2}
                          y2={y2}
                          stroke="url(#edgeFlow)"
                          strokeWidth="1.75"
                          strokeDasharray="5 4"
                        />
                        <circle cx={(x1 + x2) / 2} cy={(y1 + y2) / 2} r="2.5" fill="#22d3ee" />
                      </g>
                    ))}

                    {activeMode.nodes.map((node) => (
                      <g
                        key={`${activeMode.id}-${node.id}`}
                        transform={`translate(${node.x}, ${node.y})`}
                      >
                        <rect
                          x="-48"
                          y="-20"
                          width="96"
                          height="40"
                          rx="8"
                          fill={node.core ? "rgba(59, 130, 246, 0.22)" : "var(--bg-surface-solid)"}
                          stroke={node.core ? "#22d3ee" : "rgba(148, 163, 184, 0.35)"}
                          strokeWidth={node.core ? "1.6" : "1"}
                        />
                        <text
                          x="0"
                          y="4"
                          textAnchor="middle"
                          fontSize="10.5"
                          fontWeight="600"
                          fontFamily="JetBrains Mono, monospace"
                          fill="var(--text-primary)"
                        >
                          {node.label}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>

                <div className="mt-3.5 flex items-start justify-between gap-3">
                  <div>
                    <div
                      className="text-sm font-semibold"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {activeMode.title}
                    </div>
                    <p
                      className="mt-1 text-xs leading-relaxed"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {activeMode.summary}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {activeMode.telemetry.map((tag) => (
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
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
