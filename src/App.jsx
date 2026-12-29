import React, { useEffect, useState } from "react";
import { X } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "./data/portfolioData";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Journey from "./components/Journey";
import Certifications from "./components/Certifications";
import GitHubShowcase from "./components/GitHubShowcase";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("portfolio-theme") || "dark";
    } catch {
      return "dark";
    }
  });
  const [activeSection, setActiveSection] = useState("about");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [profileOpen, setProfileOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      setScrollProgress(Math.min(100, Math.max(0, pct)));

      const marker = window.scrollY + 180;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (marker >= el.offsetTop && marker < el.offsetTop + el.offsetHeight) {
          setActiveSection(item.id);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll("[data-reveal]"));
    const revealAtScroll = () => {
      const cutoff = window.innerHeight + 140;
      targets.forEach((el) => {
        if (el.getBoundingClientRect().top <= cutoff) {
          el.classList.add("is-revealed");
        }
      });
    };

    revealAtScroll();

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "140px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
    window.addEventListener("scroll", revealAtScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", revealAtScroll);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setProfileOpen(false);
    };
    if (profileOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [profileOpen]);

  return (
    <div className="relative min-h-screen">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="ambient-backdrop" aria-hidden="true" />

      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
        scrollProgress={scrollProgress}
      />

      <main id="main-content">
        <Hero onOpenProfileModal={() => setProfileOpen(true)} />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Certifications />
        <GitHubShowcase />
        <Contact />
      </main>

      <Footer />

      {profileOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
          onClick={() => setProfileOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="profile-modal-name"
        >
          <div
            className="surface-card relative w-full max-w-sm p-6 text-center"
            style={{ backgroundColor: "var(--bg-elevated)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setProfileOpen(false)}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg border"
              style={{
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
              }}
              aria-label="Close portrait dialog"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="mx-auto mt-2 h-60 w-60 overflow-hidden rounded-2xl border" style={{ borderColor: "var(--border-strong)" }}>
              <picture>
                <source
                  srcSet={`${import.meta.env.BASE_URL}profile.webp`}
                  type="image/webp"
                />
                <img
                  src={PROFILE.profileImage}
                  alt="Portrait of Gunasakthi Loganathan"
                  className="h-full w-full object-cover object-top"
                />
              </picture>
            </div>

            <h2
              id="profile-modal-name"
              className="font-display mt-5 text-xl font-bold"
              style={{ color: "var(--text-primary)" }}
            >
              {PROFILE.name}
            </h2>
            <p
              className="mt-1 text-sm"
              style={{ color: "var(--text-muted)" }}
            >
              {PROFILE.title}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
