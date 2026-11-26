import React, { useState, useEffect } from 'react';
import { Shield, Menu, X, Terminal, ExternalLink } from 'lucide-react';
import { navItems, personalInfo } from '../../data/portfolioData';
import { Button } from './Button';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      const sectionIds = navItems.map((item) => item.href.replace('#', ''));
      const scrollPosition = window.scrollY + 140;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sectionIds[i]);
          return;
        }
      }
      if (window.scrollY < 200) {
        setActiveSection('');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetId = href.replace('#', '');
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/85 backdrop-blur-md border-b border-[#EAE8F0] shadow-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#7655E8] to-[#5799EF] p-[2px] transition-transform duration-200 group-hover:scale-105 shadow-sm">
              <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center">
                <Shield className="w-4 h-4 text-[#7655E8] group-hover:text-[#5799EF] transition-colors" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-base font-bold text-[#17172B] tracking-tight flex items-center gap-1.5">
                {personalInfo.name}
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#7655E8]"></span>
              </span>
              <span className="text-[10px] font-mono text-[#7655E8] -mt-0.5 tracking-wider uppercase font-semibold">
                CSE • Cybersecurity
              </span>
            </div>
          </a>

          {/* Desktop Nav with Active Highlighting */}
          <nav className="hidden md:flex items-center gap-1 bg-[#FAFAFC] p-1.5 rounded-full border border-[#EAE8F0]">
            {navItems.map((item) => {
              const sectionId = item.href.replace('#', '');
              const isActive = activeSection === sectionId;

              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`px-3.5 py-1.5 rounded-full text-xs transition-all duration-200 ${
                    isActive
                      ? 'text-[#7655E8] bg-[#F4F1FF] font-bold shadow-soft'
                      : 'font-medium text-[#686879] hover:text-[#7655E8] hover:bg-[#F4F1FF]/60'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* CTA & Actions */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-xl text-[#686879] hover:text-[#17172B] hover:bg-[#F4F1FF] transition-colors border border-transparent hover:border-[#EAE8F0]"
              title="GitHub"
            >
              <Terminal className="w-4 h-4" />
            </a>
            <Button
              variant="outline"
              size="sm"
              icon={<ExternalLink className="w-3.5 h-3.5" />}
              iconPosition="right"
              onClick={() => {
                const contactEl = document.getElementById('contact');
                if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Get in Touch
            </Button>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-xl text-[#686879] hover:text-[#17172B] hover:bg-[#F4F1FF] transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-5 h-5 text-[#7655E8]" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-[#EAE8F0] px-4 pt-3 pb-5 space-y-2 shadow-lg">
          {navItems.map((item) => {
            const sectionId = item.href.replace('#', '');
            const isActive = activeSection === sectionId;

            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                  isActive
                    ? 'font-bold text-[#7655E8] bg-[#F4F1FF]'
                    : 'font-medium text-[#17172B] hover:text-[#7655E8] hover:bg-[#F4F1FF]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <div className="pt-2 border-t border-[#EAE8F0]">
            <Button
              variant="primary"
              size="sm"
              className="w-full"
              onClick={() => {
                setIsOpen(false);
                const contactEl = document.getElementById('contact');
                if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Get in Touch
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
