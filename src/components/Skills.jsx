import { useTheme } from "../context/ThemeContext";
import Reveal from "./Reveal";

function Skills() {
  const { darkMode } = useTheme();

  const skillGroups = [
    {
      title: "Programming",
      skills: ["C", "C++", "JavaScript", "Java"],
    },
    {
      title: "Frontend",
      skills: ["HTML", "CSS", "React.js", "Next.js", "Tailwind CSS", "Three.js", "GSAP"],
    },
    {
      title: "Backend",
      skills: ["Node.js", "Express.js", "Flask", "Socket.io"],
    },
    {
      title: "Database",
      skills: ["MongoDB", "SQL", "PostgreSQL", "Vercel Blob"],
    },
    {
      title: "Authentication & APIs",
      skills: ["Clerk", "REST APIs", "Google Gemini API", "WeatherAPI"],
    },
    {
      title: "Tools & Deployment",
      skills: ["Git", "GitHub", "Vercel", "Postman", "Figma"],
    },
  ];

  return (
    <section id="skills" className="py-16 md:py-24 px-6 border-b border-[var(--icon-border)] transition-colors duration-300">
      <div className="max-w-6xl mx-auto">

        <Reveal>
          <h2 className={`text-3xl font-extrabold mb-2 ${darkMode ? "text-white" : "text-[#171721]"
            }`}>Skills & Technologies</h2>
          <p className={`text-sm font-medium mb-10 ${darkMode ? "text-slate-400" : "text-[#626274]"
            }`}>Technologies and tools I work with across the full stack</p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={(index % 3) * 0.1} className="h-full">
              <div
                className={`info-card h-full border rounded-2xl p-6 space-y-4 ${
                  darkMode
                    ? "bg-slate-800/90 shadow-lg shadow-black/20"
                    : "bg-white/90 shadow-xs"
                }`}
              >
                <h3 className={`text-base font-bold pb-3 border-b border-[var(--icon-border)] text-center ${
                  darkMode ? "text-white" : "text-[#171721]"
                }`}>
                  {group.title}
                </h3>

                <div className="flex flex-wrap gap-2 justify-center">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`tag-chip px-3 py-1.5 rounded-xl text-xs font-medium shadow-2xs ${
                        darkMode
                          ? "bg-slate-900/60 text-slate-200"
                          : "bg-white/80 text-[#171721]"
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;