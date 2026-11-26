import React from 'react';
import { Shield, Github, Linkedin, Mail, Heart } from 'lucide-react';
import { personalInfo, navItems } from '../../data/portfolioData';

export const Footer: React.FC = () => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#EAE8F0] bg-[#F4F1FF]/60 text-[#686879] pt-16 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Top Grid: Brand & Quick Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Brand Info & Tagline */}
          <div className="md:col-span-6 space-y-3">
            <a
              href="#"
              onClick={handleScrollTop}
              className="flex items-center gap-2.5 group inline-flex"
            >
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#7655E8] to-[#5799EF] p-[2px] transition-transform duration-200 group-hover:scale-105 shadow-sm">
                <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center">
                  <Shield className="w-4 h-4 text-[#7655E8] group-hover:text-[#5799EF] transition-colors" />
                </div>
              </div>
              <span className="text-base font-bold text-[#17172B] tracking-tight">
                {personalInfo.name}
              </span>
            </a>

            {/* Tagline */}
            <p className="text-sm text-[#4B4B61] font-medium leading-relaxed max-w-sm">
              Building, learning and exploring technology.
            </p>

            <p className="text-xs text-[#686879] leading-relaxed max-w-sm">
              Computer Science Engineering undergraduate specializing in cybersecurity, applied cryptography, and software development.
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-6 flex flex-col md:items-end space-y-3">
            <span className="text-xs font-mono font-bold text-[#17172B] uppercase tracking-wider">
              Quick Navigation
            </span>
            <nav className="flex flex-wrap gap-x-4 gap-y-2 md:justify-end">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="text-xs font-medium text-[#686879] hover:text-[#7655E8] hover:underline transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Social Icons (GitHub, LinkedIn, Email) */}
            <div className="flex items-center gap-2 pt-2">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-white border border-[#EAE8F0] text-[#17172B] hover:text-[#7655E8] hover:border-[#E2DBFA] hover:bg-[#F4F1FF] transition-all shadow-soft"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-white border border-[#EAE8F0] text-[#5799EF] hover:text-[#7655E8] hover:border-[#E2DBFA] hover:bg-[#F4F1FF] transition-all shadow-soft"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>

              <a
                href={`mailto:${personalInfo.email}`}
                className="p-2.5 rounded-xl bg-white border border-[#EAE8F0] text-[#7655E8] hover:text-[#5799EF] hover:border-[#E2DBFA] hover:bg-[#F4F1FF] transition-all shadow-soft"
                title="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Closing Text */}
        <div className="pt-8 border-t border-[#EAE8F0] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#686879]">
          <p>© 2026 {personalInfo.name}. All rights reserved.</p>

          <p className="flex items-center gap-1.5 font-medium text-[#4B4B61]">
            <span>Designed & Built with curiosity.</span>
            <Heart className="w-3.5 h-3.5 text-[#7655E8] fill-[#7655E8]" />
          </p>
        </div>
      </div>
    </footer>
  );
};
