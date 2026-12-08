import { useState } from "react";
import { navbarData } from "../data";

const Navbar = ({ data = navbarData }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative h-full w-full flex items-center justify-between px-5 sm:px-8 lg:px-10 bg-white">
      {/* Left: Dexterity AI Wordmark in Inter (no icon), followed by Navigation Links */}
      <div className="flex items-center gap-8 xl:gap-12">
        <a href="#top" className="shrink-0">
          <span className="day1-inter text-base sm:text-[17px] font-semibold tracking-[-0.02em] text-zinc-950">
            {data.brand}
          </span>
        </a>

        {/* Desktop Nav Links (with bottom chevron arrow on dropdown items) */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-6 xl:gap-7">
          {data.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="group/link inline-flex items-center gap-1 text-sm font-medium text-zinc-600 hover:text-zinc-950 transition-colors whitespace-nowrap"
            >
              <span>{link.label}</span>
              {link.hasDropdown && (
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="w-3.5 h-3.5 text-zinc-400 transition-transform duration-200 group-hover/link:translate-y-0.5 group-hover/link:text-zinc-950"
                >
                  <path d="M4.5 6.25L8 9.75l3.5-3.5" />
                </svg>
              )}
            </a>
          ))}
        </nav>
      </div>

      {/* Far Right: Rounded Login + Explore now buttons */}
      <div className="hidden lg:flex items-center gap-2.5">
        <a
          href={data.secondaryAction.href}
          className="rounded-md border border-zinc-300 bg-white px-4 py-1.5 text-sm font-medium text-zinc-800 hover:border-zinc-950 hover:text-zinc-950 transition-colors"
        >
          {data.secondaryAction.label}
        </a>
        <a
          href={data.primaryAction.href}
          className="group rounded-md inline-flex items-center gap-2 bg-zinc-950 text-white px-4.5 py-1.5 text-sm font-medium tracking-tight hover:bg-zinc-800 transition-colors"
        >
          <span>{data.primaryAction.label}</span>
          <svg
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="w-3.5 h-3.5 text-zinc-300 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white"
          >
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </a>
      </div>

      {/* Mobile / Tablet Menu Toggle */}
      <button
        type="button"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-expanded={menuOpen}
        aria-label="Toggle navigation menu"
        className="lg:hidden inline-flex items-center justify-center p-2 rounded-md border border-zinc-300 text-zinc-900 hover:bg-zinc-100 transition-colors cursor-pointer"
      >
        <svg
          className="w-4 h-4"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          {menuOpen ? (
            <path d="M3 3l10 10M13 3L3 13" />
          ) : (
            <path d="M2 4.5h12M2 8h12M2 11.5h12" />
          )}
        </svg>
      </button>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="absolute left-0 right-0 top-full z-20 bg-white border-b border-zinc-400 px-5 py-4 flex flex-col gap-3 lg:hidden">
          {data.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-between text-sm font-medium text-zinc-700 hover:text-zinc-950 py-1"
            >
              <span>{link.label}</span>
              {link.hasDropdown && (
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  className="w-3.5 h-3.5 text-zinc-400"
                >
                  <path d="M4.5 6.25L8 9.75l3.5-3.5" />
                </svg>
              )}
            </a>
          ))}
          <div className="pt-3 border-t border-zinc-200 flex items-center justify-between gap-3">
            <a
              href={data.secondaryAction.href}
              className="rounded-md border border-zinc-300 px-4 py-1.5 text-xs font-medium text-zinc-800"
            >
              {data.secondaryAction.label}
            </a>
            <a
              href={data.primaryAction.href}
              className="rounded-md inline-flex items-center gap-2 bg-zinc-950 text-white px-4 py-1.5 text-xs font-medium"
            >
              <span>{data.primaryAction.label}</span>
              <svg
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="w-3.5 h-3.5"
              >
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
