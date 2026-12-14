import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "./Icons";
import chatImg from "../assets/chat.png";
import projectMgtImg from "../assets/project-mgt.png";
import bookImg from "../assets/book.png";
import { useTheme } from "../context/ThemeContext";
import Reveal from "./Reveal";

function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const { darkMode } = useTheme();

  const projects = [
    {
      id: "realtime-chat",
      title: "Real-Time Group Chat App",
      category: "Real-Time",
      image: chatImg,
      description: "A real-time group chat application built with React and Socket.io featuring persistent message history, dynamic room management, and WhatsApp-inspired responsive UI.",
      tech: ["React", "Tailwind CSS", "Node.js", "Socket.IO"],
      github: "https://github.com/gauravsinghcodes/Group-Chatt",
      demo: "https://group-chatt-eta.vercel.app"
    },
    {
      id: "project-management",
      title: "Project Management Platform",
      category: "Full-Stack",
      image: projectMgtImg,
      description: "Multi-workspace collaboration system built with React, Redux, Node.js/Express, & PostgreSQL (Prisma + Neon). Supports role-based access, task tracking, and Clerk authentication.",
      tech: ["React", "Redux", "Node.js", "PostgreSQL", "Clerk"],
      github: "https://github.com/gauravsinghcodes/Project-Management",
      demo: "https://project-management-ten-neon.vercel.app"
    },
    {
      id: "bookified",
      title: "Bookified - AI Voice Companion",
      category: "Full-Stack & AI",
      image: bookImg,
      description: "AI voice-powered platform turning PDFs into interactive conversational companions. Upload books, ask voice questions, and receive AI insights powered by Vapi AI.",
      tech: ["Next.js", "MongoDB", "Tailwind CSS", "Vapi AI", "Clerk"],
      github: "https://github.com/gauravsinghcodes/bookified",
      demo: "https://www.linkedin.com/posts/gaurav-singh-b3b3b7324_ai-nextjs-webdevelopment-ugcPost-7438632160908980224-COCO"
    }
  ];

  const categories = ["All", "Full-Stack", "Full-Stack & AI", "Real-Time"];

  const filteredProjects = activeCategory === "All"
    ? projects
    : projects.filter(p => p.category.includes(activeCategory) || activeCategory.includes(p.category));

  return (
    <section id="projects" className="py-16 md:py-24 px-6 border-b border-[var(--icon-border)] transition-colors duration-300">
      <div className="max-w-6xl mx-auto">

        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className={`text-3xl font-extrabold mb-2 ${darkMode ? "text-white" : "text-[#171721]"
                }`}>Projects Showcase</h2>
              <p className={`text-sm font-medium ${darkMode ? "text-slate-400" : "text-[#626274]"
                }`}>Explore my full-stack projects, AI tools, and web applications</p>
            </div>

            <div className={`text-xs font-semibold px-3.5 py-1.5 rounded-full border border-[var(--icon-border)] shadow-2xs ${darkMode ? "bg-slate-800 text-slate-300" : "bg-white/90 text-[#626274]"
              }`}>
              {filteredProjects.length} Projects
            </div>
          </div>
        </Reveal>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold cursor-pointer ${
                activeCategory === cat
                  ? "btn-filled"
                  : darkMode
                    ? "tag-chip bg-slate-800/80 text-slate-300"
                    : "tag-chip bg-white/80 text-[#626274] shadow-2xs"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 3-Column Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <Reveal key={project.id} delay={(index % 3) * 0.1} className="h-full">
              <div
                className={`project-card h-full border rounded-3xl p-5 flex flex-col justify-between space-y-4 overflow-hidden group ${darkMode
                  ? "bg-slate-800/90"
                  : "bg-white/90 shadow-xs"
                  }`}
              >
                <div className="space-y-3">
                  {/* Project Image Preview */}
                  {project.image && (
                    <div className={`w-full h-44 rounded-2xl overflow-hidden border border-[var(--icon-border)] mb-3 ${darkMode ? "bg-slate-900" : "bg-slate-100"
                      }`}>
                      <img
                        src={project.image}
                        alt={project.title}
                        className="project-photo w-full h-full object-cover object-top"
                      />
                    </div>
                  )}

                  <span className="accent-pill inline-block text-[11px] font-semibold px-3 py-1 rounded-full">
                    {project.category}
                  </span>

                  <h3 className={`text-lg font-bold leading-snug ${darkMode ? "text-white" : "text-[#171721]"
                    }`}>
                    {project.title}
                  </h3>

                  <p className={`text-xs sm:text-sm font-normal leading-relaxed ${darkMode ? "text-slate-300" : "text-[#626274]"
                    }`}>
                    {project.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[var(--icon-border)] space-y-4">
                  {/* Tech Pills */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className={`tag-chip px-2.5 py-1 rounded-lg text-[11px] font-medium ${darkMode
                          ? "bg-slate-900/60 text-slate-200"
                          : "bg-white/80 text-[#171721]"
                          }`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center justify-between pt-1">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className={`text-link inline-flex items-center gap-1.5 text-xs font-semibold ${darkMode ? "text-slate-300" : "text-[#626274]"
                        }`}
                    >
                      <GithubIcon className="w-4 h-4" />
                      <span>GitHub</span>
                    </a>

                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-filled inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;
