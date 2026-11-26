import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Code2, Sparkles, GraduationCap } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { Card } from '../common/Card';
import { Badge } from '../ui/Badge';
import { personalInfo } from '../../data/portfolioData';

export const About: React.FC = () => {
  const infoCards = [
    {
      id: 'cybersecurity',
      title: 'Cybersecurity',
      description: 'Exploring SIEM, threat detection, network security and security monitoring.',
      icon: Shield,
      iconColor: 'text-[#7655E8]',
      iconBg: 'bg-[#F4F1FF]',
      borderColor: 'border-[#E2DBFA]',
      tag: 'Security & Forensics',
    },
    {
      id: 'software-dev',
      title: 'Software Development',
      description: 'Building responsive interfaces and practical applications using modern development technologies.',
      icon: Code2,
      iconColor: 'text-[#5799EF]',
      iconBg: 'bg-[#EFF6FF]',
      borderColor: 'border-[#DBEAFE]',
      tag: 'Modern Applications',
    },
    {
      id: 'continuous-learning',
      title: 'Continuous Learning',
      description: 'Improving technical knowledge through projects, experimentation and hands-on practice.',
      icon: Sparkles,
      iconColor: 'text-[#7655E8]',
      iconBg: 'bg-[#F4F1FF]',
      borderColor: 'border-[#E2DBFA]',
      tag: 'Hands-on Growth',
    },
  ];

  return (
    <section id="about" className="py-20 border-t border-[#EAE8F0] bg-[#F4F1FF]/30 relative overflow-hidden">
      {/* Decorative soft ambient accents */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-[#F4F1FF] rounded-full blur-[80px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#EFF6FF] rounded-full blur-[90px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badgeText="About Me"
          badgeVariant="purple"
          title="A Little"
          highlightedText="About Me"
          subtitle="A perspective on my academic journey, technical direction and engineering curiosity."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* ================= LEFT SIDE: Personal Introduction ================= */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <Card className="h-full flex flex-col justify-between p-7 sm:p-8 space-y-6">
              <div className="space-y-5">
                {/* Academic Institution Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F4F1FF] border border-[#E2DBFA] text-xs font-mono text-[#7655E8] font-medium">
                  <GraduationCap className="w-4 h-4 text-[#7655E8]" />
                  <span>Manav Rachna University • B.Tech CSE</span>
                </div>

                {/* Main Heading */}
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#17172B] tracking-tight leading-snug">
                  Undergraduate in Computer Science,{' '}
                  <span className="text-gradient">Security & Engineering</span>
                </h3>

                {/* Introduction Paragraphs (Exact requested wording) */}
                <div className="space-y-4 text-sm sm:text-base text-[#4B4B61] leading-relaxed">
                  <p>
                    I'm <strong className="text-[#17172B] font-semibold">{personalInfo.name}</strong>, a Computer Science Engineering undergraduate at <strong className="text-[#17172B] font-semibold">Manav Rachna University</strong>.
                  </p>

                  <p>
                    My interests lie at the intersection of cybersecurity and software development. I enjoy understanding how systems work, identifying security challenges and building practical technology solutions.
                  </p>

                  <p>
                    Through internships and academic projects, I've gained exposure to frontend development, data science, SIEM monitoring, application development and applied cryptography.
                  </p>

                  <p className="text-[#17172B] font-medium">
                    I'm continuously working on strengthening my technical knowledge through hands-on projects and practical learning.
                  </p>
                </div>
              </div>

              {/* Focus tags */}
              <div className="pt-5 border-t border-[#F0EEF6] flex flex-wrap items-center gap-2">
                <Badge variant="purple">Cybersecurity</Badge>
                <Badge variant="blue">Software Engineering</Badge>
                <Badge variant="neutral">SIEM Monitoring</Badge>
                <Badge variant="neutral">Applied Cryptography</Badge>
              </div>
            </Card>
          </div>

          {/* ================= RIGHT SIDE: Three Information Cards ================= */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-5">
            {infoCards.map((card) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.id}
                  whileHover={{ y: -3, transition: { duration: 0.2 } }}
                  className="bg-white rounded-2xl border border-[#EAE8F0] p-6 shadow-card hover:shadow-card-hover hover:border-[#D6D0F2] transition-all duration-300 flex-1 flex flex-col justify-center group"
                >
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-xl ${card.iconBg} border ${card.borderColor} shrink-0 group-hover:scale-105 transition-transform duration-200`}>
                      <Icon className={`w-5 h-5 ${card.iconColor}`} />
                    </div>

                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-lg font-bold text-[#17172B] group-hover:text-[#7655E8] transition-colors">
                          {card.title}
                        </h4>
                        <span className="text-[10px] font-mono text-[#686879] bg-[#FAFAFC] px-2 py-0.5 rounded border border-[#EAE8F0]">
                          {card.tag}
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-[#686879] leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
