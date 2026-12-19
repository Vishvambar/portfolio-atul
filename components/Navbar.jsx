import { useState, useEffect } from "react";
import { HiOutlineBars3, HiOutlineXMark, HiOutlineDocumentText } from "react-icons/hi2";

const NAV_ITEMS = [
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ name = "Atul Kshirsagar" }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 border-b ${
        scrolled
          ? "bg-slatebase/92 backdrop-blur-md border-slate-800/90"
          : "bg-slatebase/75 backdrop-blur-sm border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-slate-50 font-semibold tracking-tight text-base sm:text-lg whitespace-nowrap group"
        >
          <span
            className="w-2.5 h-2.5 rounded-sm bg-accent inline-block transition-transform duration-200 group-hover:rotate-45"
            aria-hidden="true"
          />
          <span>
            {name}
            <span className="text-accent">.</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3.5 py-2 text-sm font-medium text-slate-300 hover:text-white rounded-lg hover:bg-white/5 transition-colors duration-150"
            >
              {item.label}
            </a>
          ))}
          <a
            href="/api/resume"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-3 inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg bg-accent text-slatebase hover:bg-accentHover transition-colors duration-150"
          >
            <HiOutlineDocumentText className="text-base" aria-hidden="true" />
            <span>Resume</span>
          </a>
        </nav>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <a
            href="/api/resume"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-accent text-slatebase hover:bg-accentHover transition-colors duration-150"
          >
            <HiOutlineDocumentText className="text-sm" aria-hidden="true" />
            <span>Resume</span>
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="p-2 rounded-lg border border-slate-700/80 text-slate-200 hover:bg-white/5 transition-colors duration-150"
          >
            {menuOpen ? (
              <HiOutlineXMark className="text-xl" aria-hidden="true" />
            ) : (
              <HiOutlineBars3 className="text-xl" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-slate-800 bg-slatebase/98 backdrop-blur-md"
        >
          <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="px-3 py-2.5 text-sm font-medium text-slate-200 hover:text-accent hover:bg-white/5 rounded-lg transition-colors duration-150"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

