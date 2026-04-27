import { NavLink, Link } from "react-router-dom";
import { useState } from "react";
import { List, X } from "@phosphor-icons/react";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/coaches", label: "Coaches" },
  { to: "/camps", label: "Camps" },
  { to: "/ability-levels", label: "Ability" },
  { to: "/video-submission", label: "Video" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header
      data-testid="site-header"
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 backdrop-blur-xl"
      style={{ background: "rgba(5,8,17,0.72)" }}
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 h-16 flex items-center justify-between">
        <Link to="/" data-testid="brand-logo" className="flex items-center gap-3 group">
          <div className="w-8 h-8 border border-[#5AC8FA] flex items-center justify-center">
            <span className="font-display text-[#5AC8FA] text-lg leading-none">LL</span>
          </div>
          <div className="leading-none">
            <div className="font-display text-white text-[18px] tracking-tight">LAKE LOUISE</div>
            <div className="font-mono-overline text-[#5AC8FA]">ELITE COACHING</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.to === "/"}
              data-testid={`nav-link-${n.label.toLowerCase()}`}
              className={({ isActive }) =>
                `font-mono-overline transition-colors hover:text-[#5AC8FA] ${
                  isActive ? "text-[#5AC8FA]" : "text-white/70"
                }`
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/registration"
            data-testid="header-book-btn"
            className="btn-sharp primary hidden md:inline-flex"
          >
            Book Camp
          </Link>
          <button
            data-testid="mobile-nav-toggle"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden text-white p-2 border border-white/10"
          >
            {open ? <X size={20} /> : <List size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-white/10 bg-[#050811]">
          <div className="px-6 py-4 flex flex-col gap-3">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === "/"}
                data-testid={`mnav-link-${n.label.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `font-mono-overline py-2 ${isActive ? "text-[#5AC8FA]" : "text-white/80"}`
                }
              >
                {n.label}
              </NavLink>
            ))}
            <Link
              to="/registration"
              data-testid="mobile-book-btn"
              onClick={() => setOpen(false)}
              className="btn-sharp primary justify-center mt-2"
            >
              Book Camp
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
