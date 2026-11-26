import React from 'react';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';
import { Experience } from './components/sections/Experience';
import { Education } from './components/sections/Education';
import { Certifications } from './components/sections/Certifications';
import { Contact } from './components/sections/Contact';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#FAFAFC] text-[#17172B] flex flex-col selection:bg-[#F4F1FF] selection:text-[#7655E8] relative overflow-x-hidden font-sans">
      {/* Soft decorative background ambient blurs */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#F4F1FF] rounded-full blur-[110px] pointer-events-none -z-10 opacity-70" />
      <div className="fixed top-1/3 -left-64 w-[450px] h-[450px] bg-[#EFF6FF] rounded-full blur-[120px] pointer-events-none -z-10 opacity-60" />
      <div className="fixed bottom-1/4 -right-64 w-[450px] h-[450px] bg-[#F4F1FF] rounded-full blur-[120px] pointer-events-none -z-10 opacity-70" />

      {/* Navigation Header */}
      <Navbar />

      {/* Main Portfolio Sections */}
      <main className="flex-1 pt-16">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;
