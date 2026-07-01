import { Link, NavLink } from "react-router-dom";
import { Car, Moon, Sun, Menu, X } from "lucide-react";
import { useState } from "react";
import { useTheme } from "../context/ThemeContext.jsx";
import clsx from "clsx";

const LINKS = [
  { to: "/find", label: "Find My Car" },
  { to: "/browse", label: "Browse" },
  { to: "/compare", label: "Compare" },
  { to: "/chat", label: "AI Chat" },
  { to: "/shortlist", label: "Shortlist" },
  { to: "/history", label: "History" },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/20 dark:border-white/5 bg-white/70 dark:bg-slate-950/70 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2 font-extrabold text-lg text-brand-600 dark:text-brand-300">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-500 text-white shadow-lg shadow-brand-500/30">
            <Car size={20} />
          </span>
          CarFinder
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                clsx(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-brand-500/10 text-brand-600 dark:text-brand-300"
                    : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white/60 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300 transition hover:bg-white dark:hover:bg-slate-800"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            className="md:hidden grid h-10 w-10 place-items-center rounded-xl border border-slate-200 dark:border-slate-700"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="md:hidden flex flex-col gap-1 px-4 pb-4 animate-fadeIn">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                clsx(
                  "rounded-lg px-3 py-2 text-sm font-medium",
                  isActive
                    ? "bg-brand-500/10 text-brand-600 dark:text-brand-300"
                    : "text-slate-600 dark:text-slate-300"
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
