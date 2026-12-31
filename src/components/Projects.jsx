import React, { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Clock,
  ExternalLink,
  Github,
  Layers,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { FEATURED_HAR_PROJECT, PROJECTS } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";

function ProjectDiagram({ type }) {
  if (type === "ocr") {
    return (
      <svg
        viewBox="0 0 360 130"
        className="h-full w-full"
        role="img"
        aria-label="ROCT Studio Gemini Vision, offline fallback, layout engine, and vector PDF diagram"
      >
        <g fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="600">
          <rect x="10" y="42" width="76" height="44" rx="8" fill="var(--bg-surface-solid)" stroke="rgba(148,163,184,0.32)" />
          <text x="48" y="61" textAnchor="middle" fill="var(--text-primary)">Upload</text>
          <text x="48" y="74" textAnchor="middle" fontSize="8" fill="var(--text-muted)">Crop / Paste</text>

          <line x1="86" y1="54" x2="118" y2="34" stroke="#22d3ee" strokeWidth="1.4" />
          <line x1="86" y1="74" x2="118" y2="94" stroke="#3b82f6" strokeWidth="1.4" strokeDasharray="4 3" />

          <rect x="118" y="12" width="112" height="40" rx="8" fill="rgba(59,130,246,0.16)" stroke="#22d3ee" strokeWidth="1.4" />
          <text x="174" y="30" textAnchor="middle" fill="var(--text-primary)">Gemini Vision</text>
          <text x="174" y="43" textAnchor="middle" fontSize="8" fill="#22d3ee">OCR + Shapes</text>

          <rect x="118" y="76" width="112" height="40" rx="8" fill="var(--bg-surface-solid)" stroke="rgba(148,163,184,0.32)" />
          <text x="174" y="94" textAnchor="middle" fill="var(--text-primary)">Offline Engine</text>
          <text x="174" y="107" textAnchor="middle" fontSize="8" fill="var(--text-muted)">Tesseract + Shapes</text>

          <line x1="230" y1="34" x2="262" y2="54" stroke="#22d3ee" strokeWidth="1.4" />
          <line x1="230" y1="94" x2="262" y2="74" stroke="#3b82f6" strokeWidth="1.4" />

          <rect x="262" y="42" width="88" height="44" rx="8" fill="var(--bg-surface-solid)" stroke="rgba(148,163,184,0.32)" />
          <text x="306" y="61" textAnchor="middle" fill="var(--text-primary)">SVG Canvas</text>
          <text x="306" y="74" textAnchor="middle" fontSize="8" fill="var(--text-muted)">jsPDF · TXT</text>
        </g>
      </svg>
    );
  }

  if (type === "security") {
    return (
      <svg
        viewBox="0 0 360 130"
        className="h-full w-full"
        role="img"
        aria-label="SafeHex target validation and CVSS pipeline diagram"
      >
        <g fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="600">
          <rect x="12" y="42" width="84" height="44" rx="8" fill="var(--bg-surface-solid)" stroke="rgba(148,163,184,0.32)" />
          <text x="54" y="62" textAnchor="middle" fill="var(--text-primary)">Target URI</text>
          <text x="54" y="75" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">Lab / Repo</text>

          <line x1="96" y1="64" x2="132" y2="64" stroke="#22d3ee" strokeWidth="1.6" />

          <rect x="132" y="42" width="94" height="44" rx="8" fill="rgba(16,185,129,0.14)" stroke="#34d399" strokeWidth="1.4" />
          <text x="179" y="62" textAnchor="middle" fill="var(--text-primary)">Policy Gate</text>
          <text x="179" y="75" textAnchor="middle" fontSize="8.5" fill="#34d399">Auth Guard</text>

          <line x1="226" y1="64" x2="258" y2="64" stroke="#34d399" strokeWidth="1.6" />

          <rect x="258" y="20" width="90" height="40" rx="8" fill="var(--bg-surface-solid)" stroke="rgba(148,163,184,0.32)" />
          <text x="303" y="38" textAnchor="middle" fill="var(--text-primary)">CVSS Tiers</text>
          <text x="303" y="51" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">Evidence Log</text>

          <rect x="258" y="72" width="90" height="40" rx="8" fill="var(--bg-surface-solid)" stroke="rgba(148,163,184,0.32)" />
          <text x="303" y="90" textAnchor="middle" fill="var(--text-primary)">Convex DB</text>
          <text x="303" y="103" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">CSV Export</text>
        </g>
      </svg>
    );
  }

  return null;
}

export default function Projects() {
  const [activeHarStage, setActiveHarStage] = useState(0);
  const [harNoticeVisible, setHarNoticeVisible] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith("#project/")) {
        const slug = hash.replace("#project/", "");
        const match = PROJECTS.find((p) => p.slug === slug);
        if (match) setSelectedProject(match);
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape" && selectedProject) {
        closeCaseStudy();
      }
    };
    if (selectedProject) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject]);

  const openCaseStudy = (project) => {
    setSelectedProject(project);
    window.history.replaceState(null, "", `#project/${project.slug}`);
  };

  const closeCaseStudy = () => {
    setSelectedProject(null);
    window.history.replaceState(null, "", "#projects");
  };

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const secondaryProjects = PROJECTS.filter((p) => !p.featured);
  const currentStage =
    FEATURED_HAR_PROJECT.architectureStages[activeHarStage];

  return (
    <section
      id="projects"
      className="section-band"
      aria-labelledby="projects-heading"
    >
      <div className="site-container">
        <SectionHeading
          id="projects-heading"
          eyebrow="Featured Work"
          title="Engineered systems and applied research"
          description="Prioritizing architectural clarity, verifiable implementation details, and real-world software engineering."
        />

        {/* PRIORITY FEATURED SPOTLIGHT: HAR WITH FEDERATED LEARNING */}
        <article
          className="surface-card reveal-item mb-10 overflow-hidden p-6 sm:p-8 lg:p-10"
          data-reveal
          style={{
            borderColor: "var(--border-accent)",
            background:
              "linear-gradient(145deg, var(--bg-surface) 0%, var(--accent-tint) 100%)",
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-5" style={{ borderColor: "var(--border-subtle)" }}>
            <div className="flex flex-wrap items-center gap-3">
              <span
                className="font-mono-tech inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider"
                style={{
                  borderColor: "var(--border-accent)",
                  backgroundColor: "var(--accent-tint)",
                  color: "var(--accent-cyan)",
                }}
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Featured Spotlight
              </span>
              <span
                className="font-mono-tech inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px]"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-subtle)",
                  color: "var(--text-secondary)",
                }}
              >
                <Clock className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                {FEATURED_HAR_PROJECT.status}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setHarNoticeVisible((v) => !v)}
                className="btn-secondary-ui !min-h-[40px] !border-amber-400/40 !px-4 !text-xs"
                aria-expanded={harNoticeVisible}
              >
                <Clock className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                <span>{FEATURED_HAR_PROJECT.buttonLabel}</span>
              </button>
            </div>
          </div>

          {harNoticeVisible && (
            <div
              role="status"
              className="mt-4 rounded-xl border px-4 py-3 text-xs sm:text-sm"
              style={{
                borderColor: "rgba(251, 191, 36, 0.35)",
                backgroundColor: "rgba(251, 191, 36, 0.08)",
                color: "var(--text-secondary)",
              }}
            >
              This Federated Learning HAR implementation is currently under active
              development. Source repository and verified evaluation benchmarks will
              be linked here once training experiments are finalized.
            </div>
          )}

          <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Narrative & Engineering Breakdown */}
            <div className="min-w-0 lg:col-span-6">
              <h3
                className="font-display text-2xl font-bold tracking-tight sm:text-3xl"
                style={{ color: "var(--text-primary)" }}
              >
                {FEATURED_HAR_PROJECT.title}
              </h3>
              <p
                className="mt-3 text-sm leading-relaxed sm:text-base"
                style={{ color: "var(--text-secondary)" }}
              >
                {FEATURED_HAR_PROJECT.subtitle}
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <h4
                    className="font-mono-tech text-[11px] uppercase tracking-[0.14em]"
                    style={{ color: "var(--accent-cyan)" }}
                  >
                    Problem Statement
                  </h4>
                  <p
                    className="mt-1.5 text-sm leading-relaxed"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {FEATURED_HAR_PROJECT.problemStatement}
                  </p>
                </div>

                <div>
                  <h4
                    className="font-mono-tech text-[11px] uppercase tracking-[0.14em]"
                    style={{ color: "var(--accent-cyan)" }}
                  >
                    Engineering Motivation
                  </h4>
                  <p
                    className="mt-1.5 text-sm leading-relaxed"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {FEATURED_HAR_PROJECT.motivation}
                  </p>
                </div>

                <div>
                  <h4
                    className="font-mono-tech text-[11px] uppercase tracking-[0.14em]"
                    style={{ color: "var(--accent-cyan)" }}
                  >
                    Architecture Focus
                  </h4>
                  <ul className="mt-2 space-y-1.5">
                    {FEATURED_HAR_PROJECT.plannedContributions.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: "var(--accent-blue)" }}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {FEATURED_HAR_PROJECT.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-tech rounded-md border px-2.5 py-1 text-[11px]"
                    style={{
                      borderColor: "var(--border-subtle)",
                      backgroundColor: "var(--bg-elevated)",
                      color: "var(--text-secondary)",
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Interactive Federated Architecture Explorer */}
            <div className="min-w-0 lg:col-span-6">
              <div
                className="rounded-2xl border p-5"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-elevated)",
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="font-mono-tech text-[11px] uppercase tracking-[0.14em]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Interactive FL Pipeline
                  </span>
                  <span
                    className="font-mono-tech text-[11px]"
                    style={{ color: "var(--accent-cyan)" }}
                  >
                    Stage {currentStage.step} / 04
                  </span>
                </div>

                {/* SVG Topology Diagram */}
                <div className="mt-4 rounded-xl border p-3" style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-canvas)" }}>
                  <svg
                    viewBox="0 0 460 190"
                    className="h-auto w-full"
                    role="img"
                    aria-label="Federated learning architecture diagram for human activity recognition"
                  >
                    {/* Edge nodes */}
                    {[
                      { label: "Client 1 · Watch", y: 34 },
                      { label: "Client 2 · Phone", y: 95 },
                      { label: "Client 3 · Sensor", y: 156 },
                    ].map((client, idx) => (
                      <g key={client.label}>
                        <rect
                          x="14"
                          y={client.y - 17}
                          width="122"
                          height="34"
                          rx="8"
                          fill={
                            activeHarStage <= 1
                              ? "rgba(59,130,246,0.18)"
                              : "var(--bg-surface-solid)"
                          }
                          stroke={
                            activeHarStage <= 1
                              ? "#22d3ee"
                              : "rgba(148,163,184,0.3)"
                          }
                          strokeWidth={activeHarStage <= 1 ? "1.5" : "1"}
                        />
                        <text
                          x="75"
                          y={client.y + 4}
                          textAnchor="middle"
                          fontSize="10"
                          fontFamily="JetBrains Mono, monospace"
                          fill="var(--text-primary)"
                        >
                          {client.label}
                        </text>
                        <line
                          x1="136"
                          y1={client.y}
                          x2="206"
                          y2="95"
                          stroke={activeHarStage === 2 ? "#22d3ee" : "#3b82f6"}
                          strokeOpacity={activeHarStage === 2 ? "0.95" : "0.4"}
                          strokeWidth="1.6"
                          strokeDasharray="4 4"
                        />
                        {idx === 1 && (
                          <text
                            x="170"
                            y="83"
                            textAnchor="middle"
                            fontSize="8.5"
                            fontFamily="JetBrains Mono, monospace"
                            fill="var(--text-muted)"
                          >
                            ΔW only
                          </text>
                        )}
                      </g>
                    ))}

                    {/* Aggregator */}
                    <rect
                      x="206"
                      y="64"
                      width="116"
                      height="62"
                      rx="10"
                      fill={
                        activeHarStage === 2
                          ? "rgba(59,130,246,0.25)"
                          : "var(--bg-surface-solid)"
                      }
                      stroke={activeHarStage === 2 ? "#22d3ee" : "rgba(148,163,184,0.35)"}
                      strokeWidth={activeHarStage === 2 ? "1.7" : "1"}
                    />
                    <text
                      x="264"
                      y="91"
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight="700"
                      fontFamily="JetBrains Mono, monospace"
                      fill="var(--text-primary)"
                    >
                      FedAvg Server
                    </text>
                    <text
                      x="264"
                      y="107"
                      textAnchor="middle"
                      fontSize="8.5"
                      fontFamily="JetBrains Mono, monospace"
                      fill="#22d3ee"
                    >
                      Weight Aggregation
                    </text>

                    {/* Global Sync */}
                    <line
                      x1="322"
                      y1="95"
                      x2="352"
                      y2="95"
                      stroke={activeHarStage === 3 ? "#22d3ee" : "#3b82f6"}
                      strokeWidth="1.7"
                    />

                    <rect
                      x="352"
                      y="68"
                      width="94"
                      height="54"
                      rx="10"
                      fill={
                        activeHarStage === 3
                          ? "rgba(34,211,238,0.16)"
                          : "var(--bg-surface-solid)"
                      }
                      stroke={activeHarStage === 3 ? "#22d3ee" : "rgba(148,163,184,0.35)"}
                      strokeWidth={activeHarStage === 3 ? "1.6" : "1"}
                    />
                    <text
                      x="399"
                      y="92"
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="600"
                      fontFamily="JetBrains Mono, monospace"
                      fill="var(--text-primary)"
                    >
                      Global HAR
                    </text>
                    <text
                      x="399"
                      y="107"
                      textAnchor="middle"
                      fontSize="8.5"
                      fontFamily="JetBrains Mono, monospace"
                      fill="var(--text-muted)"
                    >
                      Edge Inference
                    </text>
                  </svg>
                </div>

                {/* Stage Selectors */}
                <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {FEATURED_HAR_PROJECT.architectureStages.map((stage, idx) => {
                    const active = idx === activeHarStage;
                    return (
                      <button
                        key={stage.step}
                        type="button"
                        onClick={() => setActiveHarStage(idx)}
                        className="rounded-lg border p-2.5 text-left transition-colors"
                        style={{
                          borderColor: active
                            ? "var(--accent-cyan)"
                            : "var(--border-subtle)",
                          backgroundColor: active
                            ? "var(--accent-tint)"
                            : "var(--bg-subtle)",
                        }}
                      >
                        <div
                          className="font-mono-tech text-[10px]"
                          style={{
                            color: active
                              ? "var(--accent-cyan)"
                              : "var(--text-muted)",
                          }}
                        >
                          {stage.step}
                        </div>
                        <div
                          className="mt-0.5 text-xs font-medium leading-snug"
                          style={{ color: "var(--text-primary)" }}
                        >
                          {stage.title}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div
                  className="mt-3 rounded-lg border px-3.5 py-2.5 text-xs leading-relaxed"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-subtle)",
                    color: "var(--text-secondary)",
                  }}
                >
                  <strong style={{ color: "var(--text-primary)" }}>
                    {currentStage.title}:
                  </strong>{" "}
                  {currentStage.detail}
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* FLAGSHIP VERIFIED PROJECTS (ROCT & SAFEHEX) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {featuredProjects.map((project, idx) => (
            <article
              key={project.slug}
              className="surface-card surface-card-interactive reveal-item flex min-w-0 flex-col justify-between p-6 sm:p-7"
              data-reveal
              style={{ transitionDelay: `${idx * 80}ms` }}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span
                    className="font-mono-tech text-[11px] uppercase tracking-[0.14em]"
                    style={{ color: "var(--accent-cyan)" }}
                  >
                    {project.category}
                  </span>
                  <span
                    className="inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px]"
                    style={{
                      borderColor: "var(--border-subtle)",
                      backgroundColor: "var(--bg-subtle)",
                      color: "var(--text-muted)",
                    }}
                  >
                    <ShieldCheck className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                    Shipped
                  </span>
                </div>

                <h3
                  className="font-display mt-3 text-xl font-bold tracking-tight sm:text-2xl"
                  style={{ color: "var(--text-primary)" }}
                >
                  {project.title}
                </h3>

                <p
                  className="mt-2.5 text-sm leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {project.tagline}
                </p>

                {/* Architecture Diagram Box */}
                <div
                  className="mt-5 rounded-xl border p-3"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-elevated)",
                  }}
                >
                  <ProjectDiagram type={project.diagramType} />
                </div>

                {/* Key Contributions Preview */}
                <ul className="mt-5 space-y-2">
                  {project.contributions.slice(0, 2).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs leading-relaxed sm:text-[13px]"
                      style={{ color: "var(--text-muted)" }}
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: "var(--accent-cyan)" }}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t pt-5" style={{ borderColor: "var(--border-subtle)" }}>
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono-tech rounded-md border px-2 py-0.5 text-[11px]"
                      style={{
                        borderColor: "var(--border-subtle)",
                        backgroundColor: "var(--bg-subtle)",
                        color: "var(--text-secondary)",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => openCaseStudy(project)}
                    className="btn-primary-ui !min-h-[40px] !px-4 !text-xs"
                  >
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Case Study</span>
                  </button>

                  {project.liveLink && (
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary-ui !min-h-[40px] !px-3.5 !text-xs"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost-ui !min-h-[40px] !px-3.5 !text-xs"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Repository</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* SECONDARY VERIFIED PROJECTS */}
        <div
          className={`mt-6 grid grid-cols-1 gap-6 ${
            secondaryProjects.length > 1 ? "md:grid-cols-2" : ""
          }`}
        >
          {secondaryProjects.map((project, idx) => (
            <article
              key={project.slug}
              className="surface-card surface-card-interactive reveal-item flex min-w-0 flex-col justify-between p-6"
              data-reveal
              style={{ transitionDelay: `${idx * 80}ms` }}
            >
              <div>
                <span
                  className="font-mono-tech text-[11px] uppercase tracking-[0.14em]"
                  style={{ color: "var(--accent-cyan)" }}
                >
                  {project.category}
                </span>
                <h3
                  className="font-display mt-2 text-lg font-semibold sm:text-xl"
                  style={{ color: "var(--text-primary)" }}
                >
                  {project.title}
                </h3>
                <p
                  className="mt-2 text-sm leading-relaxed"
                  style={{ color: "var(--text-muted)" }}
                >
                  {project.tagline}
                </p>
              </div>

              <div className="mt-5 border-t pt-4" style={{ borderColor: "var(--border-subtle)" }}>
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono-tech rounded-md border px-2 py-0.5 text-[11px]"
                      style={{
                        borderColor: "var(--border-subtle)",
                        backgroundColor: "var(--bg-subtle)",
                        color: "var(--text-secondary)",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => openCaseStudy(project)}
                    className="btn-secondary-ui !min-h-[38px] !px-3.5 !text-xs"
                  >
                    <span>Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  {project.liveLink && (
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost-ui !min-h-[38px] !px-3.5 !text-xs"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost-ui !min-h-[38px] !px-3.5 !text-xs"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* PROJECT CASE STUDY MODAL */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
          onClick={closeCaseStudy}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <div
            className="surface-card relative max-h-[88vh] w-full max-w-2xl overflow-y-auto p-6 sm:p-8"
            style={{ backgroundColor: "var(--bg-elevated)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b pb-4" style={{ borderColor: "var(--border-subtle)" }}>
              <div>
                <span
                  className="font-mono-tech text-[11px] uppercase tracking-[0.14em]"
                  style={{ color: "var(--accent-cyan)" }}
                >
                  {selectedProject.category} · Engineering Case Study
                </span>
                <h3
                  id="case-study-title"
                  className="font-display mt-1.5 text-2xl font-bold"
                  style={{ color: "var(--text-primary)" }}
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={closeCaseStudy}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border"
                style={{
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-primary)",
                }}
                aria-label="Close case study"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 space-y-5 text-sm leading-relaxed">
              <div>
                <h4
                  className="font-mono-tech text-[11px] uppercase tracking-[0.14em]"
                  style={{ color: "var(--accent-cyan)" }}
                >
                  Problem Statement
                </h4>
                <p className="mt-1.5" style={{ color: "var(--text-secondary)" }}>
                  {selectedProject.problemStatement}
                </p>
              </div>

              <div>
                <h4
                  className="font-mono-tech text-[11px] uppercase tracking-[0.14em]"
                  style={{ color: "var(--accent-cyan)" }}
                >
                  Motivation &amp; Architecture
                </h4>
                <p className="mt-1.5" style={{ color: "var(--text-secondary)" }}>
                  {selectedProject.motivation}
                </p>
                <p className="mt-2" style={{ color: "var(--text-muted)" }}>
                  {selectedProject.architectureSummary}
                </p>
              </div>

              <div>
                <h4
                  className="font-mono-tech text-[11px] uppercase tracking-[0.14em]"
                  style={{ color: "var(--accent-cyan)" }}
                >
                  Key Engineering Contributions
                </h4>
                <ul className="mt-2 space-y-2">
                  {selectedProject.contributions.map((c) => (
                    <li
                      key={c}
                      className="flex items-start gap-2.5"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: "var(--accent-blue)" }}
                        aria-hidden="true"
                      />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4
                  className="font-mono-tech text-[11px] uppercase tracking-[0.14em]"
                  style={{ color: "var(--accent-cyan)" }}
                >
                  Challenges Solved
                </h4>
                <ul className="mt-2 space-y-2">
                  {selectedProject.challengesSolved.map((ch) => (
                    <li
                      key={ch}
                      className="flex items-start gap-2.5"
                      style={{ color: "var(--text-muted)" }}
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: "var(--accent-cyan)" }}
                        aria-hidden="true"
                      />
                      <span>{ch}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4
                  className="font-mono-tech mb-2 text-[11px] uppercase tracking-[0.14em]"
                  style={{ color: "var(--accent-cyan)" }}
                >
                  Technologies
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono-tech rounded-md border px-2.5 py-1 text-xs"
                      style={{
                        borderColor: "var(--border-subtle)",
                        backgroundColor: "var(--bg-subtle)",
                        color: "var(--text-primary)",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div
              className="mt-7 flex flex-wrap items-center gap-3 border-t pt-5"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              {selectedProject.liveLink && (
                <a
                  href={selectedProject.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-ui"
                >
                  <span>Open Live Application</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              <a
                href={selectedProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary-ui"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>View Source on GitHub</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
