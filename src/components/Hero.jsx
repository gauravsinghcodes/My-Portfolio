import { useEffect, useState } from "react";
import profileImage from "../assets/gaurav.jpg";
import { GithubIcon, LinkedinIcon, InstagramIcon } from "./Icons";
import { ArrowUpRight } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const ROLES = [
  "Full Stack Developer",
  "MERN Stack Specialist",
  "Software Engineer",
];

function Hero() {
  const { darkMode } = useTheme();
  const linkedinUrl = "https://www.linkedin.com/in/gaurav-singh-b3b3b7324/";
  const githubUrl = "https://github.com/gauravsinghcodes";
  const instagramUrl = "https://www.instagram.com/gaurav_singh_1615/";

  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState(() =>
    reducedMotion ? ROLES[0].length : 0
  );
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = (e) => {
      setReducedMotion(e.matches);
    };
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return undefined;

    let timer = null;
    const currentRole = ROLES[roleIndex];

    const scheduleStep = () => {
      if (document.hidden) return;

      if (!isDeleting && charCount < currentRole.length) {
        timer = setTimeout(() => setCharCount((c) => c + 1), 65);
      } else if (!isDeleting && charCount === currentRole.length) {
        timer = setTimeout(() => setIsDeleting(true), 1800);
      } else if (isDeleting && charCount > 0) {
        timer = setTimeout(() => setCharCount((c) => c - 1), 38);
      } else {
        timer = setTimeout(() => {
          setIsDeleting(false);
          setRoleIndex((idx) => (idx + 1) % ROLES.length);
        }, 260);
      }
    };

    const handleVisibility = () => {
      if (document.hidden) {
        if (timer) clearTimeout(timer);
      } else {
        scheduleStep();
      }
    };

    scheduleStep();
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      if (timer) clearTimeout(timer);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [charCount, isDeleting, reducedMotion, roleIndex]);

  const displayedRole = reducedMotion
    ? ROLES[0]
    : ROLES[roleIndex].slice(0, charCount);

  return (
    <section id="home" className="min-h-[calc(100vh-4rem)] flex items-center py-12 md:py-16 px-6 border-b border-[var(--icon-border)] transition-colors duration-300">
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

        {/* Left Column */}
        <div className="lg:col-span-7 space-y-6 text-left">

          {/* Main Title & Cycling Role */}
          <div className="hero-enter space-y-2" style={{ animationDelay: "0s" }}>
            <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight ${darkMode ? "text-white" : "text-[#171721]"
              }`}>
              Hi, I'm <span>Gaurav Singh</span>
            </h1>

            <div
              className="min-h-7 sm:min-h-8 flex items-center"
              aria-label="Full Stack Developer, MERN Stack Specialist, Software Engineer"
            >
              <span
                aria-hidden="true"
                className="text-base sm:text-xl font-semibold leading-7 sm:leading-8 text-[var(--btn-bg)] whitespace-nowrap"
              >
                {displayedRole}
                {!reducedMotion && <span className="typing-cursor" />}
              </span>
            </div>
          </div>

          {/* Subtitle / Paragraph */}
          <p
            className={`hero-enter text-base sm:text-lg md:text-xl font-normal leading-relaxed max-w-2xl ${darkMode ? "text-slate-300" : "text-[#626274]"
              }`}
            style={{ animationDelay: "0.12s" }}
          >
            I'm a Full Stack Web Developer and Software Engineer specializing in scalable web applications with React, Next.js, Node.js, Express, Flask, PostgreSQL, and MongoDB.
          </p>

          {/* Roles Badges */}
          <div
            className="hero-enter flex flex-wrap gap-2 pt-1"
            style={{ animationDelay: "0.24s" }}
          >
            {["MERN Stack", "PERN Stack", "Full-Stack Dev"].map((role) => (
              <span
                key={role}
                className={`tag-chip px-3.5 py-1 rounded-full text-xs font-semibold shadow-2xs ${darkMode
                  ? "bg-slate-800/80 text-slate-200"
                  : "bg-white/90 text-[#171721]"
                  }`}
              >
                {role}
              </span>
            ))}
          </div>

          {/* Buttons */}
          <div
            className="hero-enter flex flex-wrap items-center gap-3 pt-3"
            style={{ animationDelay: "0.36s" }}
          >
            <a
              href="#projects"
              className="hero-btn-primary px-6 py-3.5 rounded-full font-medium text-sm flex items-center justify-center gap-2"
            >
              <span>View Projects</span>
              <ArrowUpRight className="hero-btn-arrow w-4 h-4" />
            </a>

            <div className="flex items-center gap-3">
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="hero-btn-icon p-3.5 rounded-full flex items-center justify-center shrink-0"
                title="GitHub Profile"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="w-5 h-5" />
              </a>

              <a
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="hero-btn-icon p-3.5 rounded-full flex items-center justify-center shrink-0"
                title="LinkedIn Profile"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="w-5 h-5" />
              </a>

              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="hero-btn-icon p-3.5 rounded-full flex items-center justify-center shrink-0"
                title="Instagram Profile"
                aria-label="Instagram Profile"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Profile Image Card Container */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="profile-float">
            <div className={`profile-ring p-1 rounded-full border ${darkMode
              ? "bg-slate-800/90 shadow-xl shadow-black/30"
              : "bg-white/90 shadow-sm"
              }`}>
              <div className="w-56 h-56 sm:w-72 sm:h-72 rounded-full overflow-hidden bg-slate-900/10">
                <img
                  src={profileImage}
                  alt="Gaurav Singh"
                  className="profile-photo w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
