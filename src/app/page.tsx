"use client";

import { useState } from "react";
import LoadingScreen from "@/components/LoadingScreen";
import SmoothScroll from "@/components/SmoothScroll";
import BackgroundEffects from "@/components/BackgroundEffects";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Stats from "@/components/Stats";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Brands from "@/components/Brands";
import Services from "@/components/Services";
import WhyHireMe from "@/components/WhyHireMe";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <LoadingScreen onComplete={() => setIsLoading(false)} />
      
      {!isLoading && (
        <SmoothScroll>
          <BackgroundEffects />
          <CustomCursor />
          <ScrollProgress />
          <Navbar />
          
          <main className="flex flex-col min-h-screen relative z-10">
            <Hero />
            <About />
            <Stats />
            <Skills />
            <Experience />
            <Projects />
            <Brands />
            <Services />
            <WhyHireMe />
            <Education />
            <Contact />
          </main>
          
          <Footer />
          <BackToTop />
        </SmoothScroll>
      )}
    </>
  );
}
