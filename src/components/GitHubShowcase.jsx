import React, { useState } from "react";
import { ExternalLink, GitFork, Github, Star, RefreshCw } from "lucide-react";
import { GITHUB_REPOS_FALLBACK, PROFILE } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";

const LANGUAGE_COLORS = {
  JavaScript: "#facc15",
  TypeScript: "#3b82f6",
  Python: "#38bdf8",
  "Jupyter Notebook": "#fb923c",
  HTML: "#f97316",
  CSS: "#60a5fa",
};

function formatDate(iso) {
  if (!iso) return "";
  try {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return "";
  }
}

const INITIAL_ENGINEERING_REPOS = GITHUB_REPOS_FALLBACK.filter(
  (r) => r.name !== "Portfolio"
);

export default function GitHubShowcase() {
  const [repos, setRepos] = useState(INITIAL_ENGINEERING_REPOS);
  const [sourceStatus, setSourceStatus] = useState("snapshot"); // snapshot | syncing | live | fallback

  const syncFromGitHub = async () => {
    setSourceStatus("syncing");
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);

    try {
      const res = await fetch(
        `https://api.github.com/users/${PROFILE.githubUsername}/repos?sort=pushed&per_page=10`,
        { signal: controller.signal }
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        const filtered = data
          .filter((r) => !r.fork && r.name !== "Portfolio")
          .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
          .slice(0, 4);
        if (filtered.length > 0) {
          setRepos(filtered);
          setSourceStatus("live");
          return;
        }
      }
      setSourceStatus("fallback");
    } catch {
      setSourceStatus("fallback");
    } finally {
      clearTimeout(timer);
    }
  };

  return (
    <section
      id="github"
      className="section-band"
      aria-labelledby="github-heading"
    >
      <div className="site-container">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            id="github-heading"
            eyebrow="Open Source & Repositories"
            title="Public engineering work on GitHub"
            description="Selected public repositories prioritizing applied AI, security engineering, and full-stack architecture over repository volume."
          />

          <div className="mb-10 flex flex-wrap items-center gap-3 lg:mb-12">
            <button
              type="button"
              onClick={syncFromGitHub}
              disabled={sourceStatus === "syncing"}
              className="font-mono-tech inline-flex min-h-[38px] items-center gap-2 rounded-lg border px-3 py-1.5 text-xs transition-colors hover:border-[var(--accent-cyan)] disabled:opacity-60"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-subtle)",
                color: "var(--text-secondary)",
              }}
              title="Fetch latest public repository metadata from GitHub API"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${
                  sourceStatus === "syncing" ? "animate-spin" : ""
                }`}
                aria-hidden="true"
              />
              <span>
                {sourceStatus === "live"
                  ? "Synced Live · Refresh"
                  : sourceStatus === "syncing"
                  ? "Syncing GitHub..."
                  : sourceStatus === "fallback"
                  ? "API Rate Limited · Snapshot"
                  : "Sync Live from GitHub"}
              </span>
            </button>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary-ui !min-h-[38px] !px-3.5 !text-xs"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>@{PROFILE.githubUsername}</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div
          className={`grid grid-cols-1 gap-5 md:grid-cols-2 ${
            repos.length === 3 ? "lg:grid-cols-3" : ""
          }`}
        >
          {repos.map((repo, idx) => {
            const langColor =
              LANGUAGE_COLORS[repo.language] || "var(--accent-cyan)";
            const fallbackRepo = GITHUB_REPOS_FALLBACK.find(
              (f) => f.name === repo.name
            );
            const description =
              repo.description ||
              fallbackRepo?.description ||
              "Public engineering repository.";

            return (
              <article
                key={repo.name}
                className="surface-card surface-card-interactive reveal-item flex min-w-0 flex-col justify-between p-6"
                data-reveal
                style={{ transitionDelay: `${idx * 60}ms` }}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3
                      className="font-mono-tech break-words text-sm font-semibold leading-snug sm:text-[15px]"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {repo.name}
                    </h3>
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 rounded-md p-1.5 transition-colors hover:bg-[var(--bg-subtle)]"
                      style={{ color: "var(--text-muted)" }}
                      aria-label={`Open ${repo.name} on GitHub`}
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>

                  <p
                    className="mt-2.5 text-sm leading-relaxed"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {description}
                  </p>
                </div>

                <div
                  className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4 text-xs"
                  style={{
                    borderColor: "var(--border-subtle)",
                    color: "var(--text-secondary)",
                  }}
                >
                  <div className="flex items-center gap-3.5">
                    {repo.language && (
                      <span className="inline-flex items-center gap-1.5">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: langColor }}
                          aria-hidden="true"
                        />
                        <span>{repo.language}</span>
                      </span>
                    )}

                    <span
                      className="font-mono-tech inline-flex items-center gap-1"
                      style={{ color: "var(--text-muted)" }}
                    >
                      <Star className="h-3.5 w-3.5" aria-hidden="true" />
                      {repo.stargazers_count ?? 0}
                    </span>

                    <span
                      className="font-mono-tech inline-flex items-center gap-1"
                      style={{ color: "var(--text-muted)" }}
                    >
                      <GitFork className="h-3.5 w-3.5" aria-hidden="true" />
                      {repo.forks_count ?? 0}
                    </span>
                  </div>

                  {repo.pushed_at && (
                    <span
                      className="font-mono-tech text-[11px]"
                      style={{ color: "var(--text-muted)" }}
                    >
                      Updated {formatDate(repo.pushed_at)}
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
