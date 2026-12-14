import { ArrowUp } from "lucide-react";
import { GithubIcon, LinkedinIcon, InstagramIcon } from "./Icons";
import { useTheme } from "../context/ThemeContext";

function Footer() {
  const { darkMode } = useTheme();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className={`py-8 px-6 border-t border-[var(--icon-border)] text-sm transition-colors duration-300 ${darkMode ? "bg-[#070a12] text-slate-300" : "bg-[#F7F7FA] text-[#171721]"
      }`}>
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">

        {/* Copyright */}
        <div className="flex items-center gap-3">
          <p className={`font-medium ${darkMode ? "text-slate-400" : "text-[#626274]"}`}>
            © {new Date().getFullYear()} Gaurav Singh. All rights reserved.
          </p>
        </div>

        {/* Links & Circular Back to Top Button */}
        <div className="flex items-center gap-5">
          <a
            href="https://github.com/gauravsinghcodes"
            target="_blank"
            rel="noreferrer"
            className={`text-link flex items-center gap-1.5 text-xs font-semibold ${darkMode ? "text-slate-300" : "text-[#626274]"
              }`}
          >
            <GithubIcon className="w-4 h-4" />
            <span>GitHub</span>
          </a>

          <a
            href="https://www.linkedin.com/in/gaurav-singh-b3b3b7324/"
            target="_blank"
            rel="noreferrer"
            className={`text-link flex items-center gap-1.5 text-xs font-semibold ${darkMode ? "text-slate-300" : "text-[#626274]"
              }`}
          >
            <LinkedinIcon className="w-4 h-4" />
            <span>LinkedIn</span>
          </a>

          <a
            href="https://www.instagram.com/gaurav_singh_1615/"
            target="_blank"
            rel="noreferrer"
            className={`text-link flex items-center gap-1.5 text-xs font-semibold ${darkMode ? "text-slate-300" : "text-[#626274]"
              }`}
          >
            <InstagramIcon className="w-4 h-4" />
            <span>Instagram</span>
          </a>

          {/* Circular Arrow-Only Back to Top Button */}
          <button
            onClick={scrollToTop}
            className="btn-filled w-10 h-10 rounded-full flex items-center justify-center shrink-0 cursor-pointer"
            aria-label="Back to top"
            title="Back to top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
