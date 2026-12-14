import { useEffect, useState } from "react";
import { Menu, X, ExternalLink, Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { SakuraIcon } from "./Icons";

function Navbar({ sakuraEnabled = true, onToggleSakura }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const { darkMode, toggleTheme } = useTheme();

  const resumeUrl = "https://drive.google.com/file/d/16HAzU3AO9Q4pjQdm9iEPtFSTXM5OMBKR/view?usp=drive_link";

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const sectionIds = ["home", "about", "skills", "experience", "projects", "contact"];
    const handleScroll = () => {
      const scrollMarker = window.scrollY + 120;
      let current = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMarker) {
          current = id === "home" ? "" : `#${id}`;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 backdrop-blur-md border-b border-[var(--icon-border)] transition-colors duration-300 ${darkMode ? "bg-[#0e0e17]/80 text-[#F8FAFC]" : "bg-[#F7F7FA]/85 text-[#171721]"
      }`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">

        {/* Website Logo & Brand Name */}
        <a href="#home" className="flex items-center gap-2.5 group shrink-0">
          <span className={`text-base font-extrabold tracking-tight whitespace-nowrap transition-colors duration-200 group-hover:text-[var(--btn-bg)] ${darkMode ? "text-white" : "text-[#171721]"
            }`}>
            Gaurav Singh
          </span>
        </a>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              data-active={activeSection === link.href ? "true" : undefined}
              className={`nav-link text-xs font-semibold uppercase tracking-wider ${darkMode ? "text-slate-300" : "text-[#626274]"
                }`}
            >
              {link.name}
            </a>
          ))}

          <div className="flex items-center gap-2.5">

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="nav-icon-btn p-2.5 rounded-full cursor-pointer"
              aria-label="Toggle theme"
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>

          {/* Resume Button */}
          <a
            href={resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="navbar-btn-resume px-5 py-2 text-xs font-semibold rounded-full flex items-center gap-1.5"
          >
            <span>Resume</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </nav>

        {/* Mobile Right Controls: Sakura Toggle + Theme Toggle + Menu Hamburger */}
        <div className="flex items-center gap-1.5 sm:gap-2 md:hidden shrink-0">
          {onToggleSakura && (
            <button
              onClick={onToggleSakura}
              data-active={sakuraEnabled ? "true" : undefined}
              className="nav-icon-btn p-2 rounded-full cursor-pointer"
              aria-label="Toggle sakura rain"
              aria-pressed={sakuraEnabled}
              title={sakuraEnabled ? "Pause Sakura Rain" : "Enable Sakura Rain"}
            >
              <SakuraIcon className="w-4 h-4" />
            </button>
          )}

          <button
            onClick={toggleTheme}
            className="nav-icon-btn p-2 rounded-full cursor-pointer"
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2 rounded-lg transition-colors duration-200 cursor-pointer hover:text-[var(--btn-bg)] hover:bg-[var(--btn-tint)] ${darkMode ? "text-slate-300" : "text-[#626274]"
              }`}
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className={`md:hidden border-b border-[var(--icon-border)] px-6 py-4 space-y-3 shadow-lg ${darkMode ? "bg-[#0e0e17]" : "bg-[#F7F7FA]"
          }`}>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              data-active={activeSection === link.href ? "true" : undefined}
              className={`nav-link inline-block py-1 text-sm font-bold mr-6 ${darkMode ? "text-slate-200" : "text-[#171721]"
                }`}
            >
              {link.name}
            </a>
          ))}
          <div className="pt-2">
            <a
              href={resumeUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="text-link inline-flex items-center gap-1.5 text-[var(--btn-bg)] font-extrabold text-sm"
            >
              <span>View Resume</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;