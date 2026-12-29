import React, { useEffect, useState } from "react";
import { FileDown, Menu, Moon, Sun, X } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "../data/portfolioData";

export default function Navbar({
  activeSection,
  theme,
  onToggleTheme,
  scrollProgress,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className="sticky top-0 z-50 backdrop-blur-xl transition-colors duration-200"
      style={{
        backgroundColor: "var(--nav-bg)",
        borderBottom: "1px solid var(--border-subtle)",
      }}
    >
      {/* Top scroll progress indicator */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px]"
        aria-hidden="true"
      >
        <div
          className="h-full transition-[width] duration-75"
          style={{
            width: `${scrollProgress}%`,
            background:
              "linear-gradient(90deg, var(--accent-blue), var(--accent-cyan))",
          }}
        />
      </div>

      <div className="site-container flex h-[68px] items-center justify-between gap-4">
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, "top")}
          title="Back to top"
          className="group flex items-center gap-3 rounded-lg py-1 focus-visible:outline-none"
        >
          <span
            className="font-display flex h-9 w-9 items-center justify-center rounded-lg text-sm font-bold tracking-tight transition-transform duration-200 group-hover:scale-105"
            style={{
              background: "var(--accent-tint)",
              border: "1px solid var(--border-accent)",
              color: "var(--text-primary)",
            }}
            aria-hidden="true"
          >
            {PROFILE.initials}
          </span>
          <div className="hidden sm:block">
            <div
              className="font-display text-sm font-semibold tracking-tight"
              style={{ color: "var(--text-primary)" }}
            >
              {PROFILE.name}
            </div>
            <div
              className="font-mono-tech text-[11px]"
              style={{ color: "var(--text-muted)" }}
              aria-hidden="true"
            >
              AI/ML · Software Engineering
            </div>
          </div>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className="relative rounded-lg px-3 py-2 text-[13.5px] font-medium transition-colors"
                style={{
                  color: isActive ? "var(--text-primary)" : "var(--text-muted)",
                  backgroundColor: isActive ? "var(--bg-subtle)" : "transparent",
                }}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute inset-x-3 bottom-1 h-[2px] rounded-full"
                    style={{ backgroundColor: "var(--accent-cyan)" }}
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFilename}
            className="btn-secondary-ui hidden !min-h-[38px] !px-3.5 !py-1.5 !text-[13px] sm:inline-flex"
          >
            <FileDown className="h-4 w-4" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-lg border transition-colors hover:border-[var(--accent-cyan)]"
            style={{
              borderColor: "var(--border-subtle)",
              backgroundColor: "var(--bg-subtle)",
              color: "var(--text-primary)",
            }}
            aria-label={
              theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
            }
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border lg:hidden"
            style={{
              borderColor: "var(--border-subtle)",
              backgroundColor: "var(--bg-subtle)",
              color: "var(--text-primary)",
            }}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="border-t px-4 py-4 lg:hidden"
          style={{
            borderColor: "var(--border-subtle)",
            backgroundColor: "var(--bg-elevated)",
          }}
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className="flex min-h-[44px] items-center justify-between rounded-lg px-3 text-sm font-medium"
                  style={{
                    color: isActive ? "var(--text-primary)" : "var(--text-secondary)",
                    backgroundColor: isActive ? "var(--accent-tint)" : "transparent",
                  }}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: "var(--accent-cyan)" }}
                    />
                  )}
                </a>
              );
            })}
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFilename}
              className="btn-primary-ui mt-2 w-full"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume (PDF)</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
