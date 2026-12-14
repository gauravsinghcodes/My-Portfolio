import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import SakuraRain from "./components/SakuraRain";
import { ThemeProvider, useTheme } from "./context/ThemeContext";

function MainContent() {
  const { darkMode } = useTheme();
  const [sakuraEnabled, setSakuraEnabled] = useState(() => {
    const saved = localStorage.getItem("sakuraRain");
    return saved !== null ? saved === "true" : true;
  });

  useEffect(() => {
    localStorage.setItem("sakuraRain", String(sakuraEnabled));
  }, [sakuraEnabled]);

  useEffect(() => {
    const syncVisibility = () => {
      document.documentElement.classList.toggle("tab-hidden", document.hidden);
    };
    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      document.removeEventListener("visibilitychange", syncVisibility);
      document.documentElement.classList.remove("tab-hidden");
    };
  }, []);

  const toggleSakura = () => {
    setSakuraEnabled((prev) => !prev);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? "bg-[#0e0e17] text-[#F8FAFC]" : "bg-[#F7F7FA] text-[#171721]"
      }`}>
      <SakuraRain enabled={sakuraEnabled} />
      <Navbar sakuraEnabled={sakuraEnabled} onToggleSakura={toggleSakura} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <MainContent />
    </ThemeProvider>
  );
}

export default App;