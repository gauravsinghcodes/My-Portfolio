import { useEffect } from "react";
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

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? "bg-[#0e0e17] text-[#F8FAFC]" : "bg-[#F7F7FA] text-[#171721]"
      }`}>
      <SakuraRain />
      <Navbar />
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