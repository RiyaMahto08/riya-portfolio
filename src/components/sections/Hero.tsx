import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Mail,
} from 'lucide-react';
import { Button } from '../common/Button';
import { Badge } from '../ui/Badge';
import { personalInfo } from '../../data/portfolioData';
import { fadeIn, staggerContainer } from '../../utils/animations';

export const Hero: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28 overflow-hidden bg-[#FAFAFC]">
      {/* Decorative soft lavender & blue ambient background elements */}
      <div className="absolute top-12 left-1/4 w-[650px] h-[350px] bg-[#F4F1FF] rounded-full blur-[100px] pointer-events-none -z-10 opacity-70" />
      <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-[#EFF6FF] rounded-full blur-[90px] pointer-events-none -z-10 opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          animate="show"
          variants={staggerContainer}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
        >
          {/* ================= INTRODUCTION (LEFT SIDE) ================= */}
          <div className="lg:col-span-8 xl:col-span-7 space-y-6 sm:space-y-7 text-left">
            {/* Small introduction badge */}
            <motion.div variants={fadeIn('up', 0.1)} className="inline-flex items-center">
              <Badge variant="purple" className="px-3.5 py-1.5 shadow-soft">
                <span className="w-2 h-2 rounded-full bg-[#7655E8] animate-pulse mr-1" />
                <span className="font-semibold tracking-wider text-[11px] uppercase">
                  {personalInfo.badge}
                </span>
              </Badge>
            </motion.div>

            {/* Main heading */}
            <motion.h1
              variants={fadeIn('up', 0.2)}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#17172B] leading-[1.15]"
            >
              Hi, I'm{' '}
              <span className="text-gradient">
                {personalInfo.name}
              </span>
              .
            </motion.h1>

            {/* Sub-heading */}
            <motion.p
              variants={fadeIn('up', 0.25)}
              className="text-base sm:text-lg lg:text-xl font-medium text-[#4B4B61] font-mono tracking-wide"
            >
              {personalInfo.tagline}
            </motion.p>

            {/* Description */}
            <motion.p
              variants={fadeIn('up', 0.3)}
              className="text-[#686879] text-base sm:text-lg leading-relaxed max-w-2xl font-normal"
            >
              {personalInfo.bio}
            </motion.p>

            {/* Three Action Buttons with Violet & White Styling */}
            <motion.div
              variants={fadeIn('up', 0.35)}
              className="flex flex-wrap items-center justify-start gap-3.5 pt-2"
            >
              <Button
                variant="primary"
                size="md"
                icon={<ArrowRight className="w-4 h-4" />}
                iconPosition="right"
                onClick={() => scrollTo('projects')}
              >
                Explore My Projects
              </Button>

              <Button
                href="/resume.pdf"
                download="Riya-Mahto-Resume.pdf"
                variant="secondary"
                size="md"
                icon={<Download className="w-4 h-4 text-[#7655E8]" />}
              >
                Download Resume
              </Button>

              <Button
                variant="outline"
                size="md"
                icon={<Mail className="w-4 h-4 text-[#7655E8]" />}
                onClick={() => scrollTo('contact')}
              >
                Contact Me
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
