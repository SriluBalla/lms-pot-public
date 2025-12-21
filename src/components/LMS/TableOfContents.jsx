import "@styles/Course/Toc.css";
import { useEffect, useRef, useState } from "react";

export default function TableOfContents({
  containerSelector = ".body__outline",
  stickyOffset = 0,
}) {
  const [headings, setHeadings] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const observerRef = useRef(null);
  const rafRef = useRef(null);

  // Collect headings and ensure unique, stable IDs
  useEffect(() => {
    const container = document.querySelector(containerSelector);
    if (!container) return;

    const selector = "h1, h2, h3, h4";

    const collect = () => {
      const nodes = Array.from(container.querySelectorAll(selector)).filter(
        (el) => (el.textContent || "").trim() !== ""
      );

      // helper to slug text
      const slug = (s) =>
        String(s || "")
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9\s-]/g, "")
          .replace(/\s+/g, "-")
          .replace(/-+/g, "-");

      // Track how many times we've seen each base id (to de-dupe)
      const counts = new Map();

      const items = nodes.map((el) => {
        const level = parseInt(el.tagName.slice(1), 10);

        // Prefer existing id; else slug from text; else "heading"
        const base =
          (el.id && el.id.trim()) || slug(el.textContent || "") || "heading";

        const seen = counts.get(base) || 0;
        counts.set(base, seen + 1);

        // First occurrence uses base; later ones get an ordinal suffix
        const id = seen === 0 ? base : `${base}-${seen + 1}`;

        // Write back to DOM to keep anchors consistent
        if (el.id !== id) el.id = id;

        return { id, text: el.textContent || "", level };
      });

      setHeadings(items);
    };

    // Initial collect (batched via rAF)
    rafRef.current = requestAnimationFrame(collect);

    // Observe DOM changes inside the container
    observerRef.current = new MutationObserver(() => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(collect);
    });
    observerRef.current.observe(container, { childList: true, subtree: true });

    return () => {
      observerRef.current?.disconnect();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [containerSelector]);

  // Deep-link support (?section=your-id)
  useEffect(() => {
    const scrollToSectionFromURL = () => {
      const url = new URL(window.location.href);
      const section = url.searchParams.get("section");
      if (!section) return;
      const el = document.getElementById(section);
      if (!el) return;
      requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const absoluteTop = window.pageYOffset + rect.top;
        const target = Math.max(absoluteTop - stickyOffset, 0);
        window.scrollTo({ top: target, behavior: "auto" });
      });
    };
    scrollToSectionFromURL();
    const onPop = () => scrollToSectionFromURL();
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [stickyOffset]);

  // Body scroll lock + ESC to close mobile sheet
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setIsOpen(false);
    if (isOpen) document.body.classList.add("toc-no-scroll");
    else document.body.classList.remove("toc-no-scroll");
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("toc-no-scroll");
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  const goTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const absoluteTop = window.pageYOffset + rect.top;
    const target = Math.max(absoluteTop - stickyOffset, 0);
    window.scrollTo({ top: target, behavior: "smooth" });

    const url = new URL(window.location.href);
    url.searchParams.set("section", id);
    history.replaceState(null, "", url.toString());
  };

  if (headings.length === 0) return null;

  return (
    <>
      {/* Desktop sidebar (hidden on mobile via CSS) */}
      <nav className="toc-container" aria-label="Table of contents">
        <ul className="toc-list bullet-no">
          {headings.map((h, idx) => (
            <li key={`${h.id}-${idx}`} className={`toc-item toc-level-${h.level}`}>
              <a
                href={`?section=${encodeURIComponent(h.id)}`}
                onClick={(e) => {
                  e.preventDefault();
                  goTo(h.id);
                }}
              >
                {h.text}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile FAB (inline, like Header) */}
      <button
        type="button"
        className="toc-fab button"
        aria-controls="toc-sheet"
        aria-expanded={isOpen}
        data-open={isOpen ? "true" : "false"}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setIsOpen(true);
        }}
      >
        ☰ Contents
      </button>

      {/* Mobile overlay + sheet (inline, like Header) */}
      <div
        className={`toc-overlay ${isOpen ? "is-open" : ""}`}
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
        data-open={isOpen ? "true" : "false"}
      />
      <nav
        id="toc-sheet"
        className={`toc-sheet ${isOpen ? "is-open" : ""}`}
        aria-label="Table of contents"
        role="dialog"
        aria-modal="true"
        data-open={isOpen ? "true" : "false"}
        onClick={(e) => e.stopPropagation()} // clicks inside don’t close
      >
        <div className="toc-sheet__header">
          <div className="toc-sheet__title">Contents</div>
          <button
            type="button"
            className="toc-close button"
            onClick={() => setIsOpen(false)}
          >
            ✕
          </button>
        </div>
        <div className="toc-sheet__content">
          <ul className="toc-list">
            {headings.map((h, idx) => (
              <li key={`${h.id}-${idx}`} className={`toc-item toc-level-${h.level}`}>
                <a
                  href={`?section=${encodeURIComponent(h.id)}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setIsOpen(false);
                    goTo(h.id);
                  }}
                >
                  {h.text}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}
