"use client";

import { useState } from "react";
import { portfolioDataByLang } from "@/data/portfolioData";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MarqueeBanner from "@/components/MarqueeBanner";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import BlogsSection from "@/components/BlogsSection";
import ContactFooter from "@/components/ContactFooter";
import CursorBackground from "@/components/CursorBackground";

export default function HomePage() {
  const [activeSection, setActiveSection] = useState("home");
  const [isLightMode, setIsLightMode] = useState(false);
  const [language, setLanguage] = useState("id");

  const currentData = portfolioDataByLang[language] || portfolioDataByLang.id;

  return (
    <div
      className={`min-h-screen relative transition-colors duration-300 ${
        isLightMode
          ? "light-mode bg-[#F7F5FF] text-[#160D2B]"
          : "bg-[#0B0714] text-white"
      }`}
    >
      <CursorBackground isLightMode={isLightMode} />

      <Navbar
        brand={currentData.brand}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        isLightMode={isLightMode}
        onToggleTheme={() => setIsLightMode((prev) => !prev)}
        language={language}
        onToggleLanguage={() =>
          setLanguage((prev) => (prev === "id" ? "en" : "id"))
        }
      />

      <main>
        <HeroSection hero={currentData.hero} />
        <MarqueeBanner items={currentData.marqueeItems} />
        <ServicesSection servicesSection={currentData.servicesSection} />
        <AboutSection about={currentData.about} />
        <ProjectsSection projectsSection={currentData.projectsSection} />
        <BlogsSection blogsSection={currentData.blogsSection} />
      </main>

      <ContactFooter
        contact={currentData.contact}
        brand={currentData.brand}
      />
    </div>
  );
}