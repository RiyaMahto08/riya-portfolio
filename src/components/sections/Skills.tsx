import React from 'react';
import { motion } from 'framer-motion';
import { Code, Shield, Layout, Cpu, CheckCircle2 } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { Card } from '../common/Card';
import { skillCategories } from '../../data/portfolioData';

export const Skills: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code':
        return <Code className="w-5 h-5 text-[#7655E8]" />;
      case 'Shield':
        return <Shield className="w-5 h-5 text-[#7655E8]" />;
      case 'Layout':
        return <Layout className="w-5 h-5 text-[#5799EF]" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5 text-[#7655E8]" />;
      default:
        return <Code className="w-5 h-5 text-[#7655E8]" />;
    }
  };

  const getCardTag = (title: string) => {
    switch (title) {
      case 'Programming Languages':
        return 'Core Logic';
      case 'Cybersecurity':
        return 'Defense & Analysis';
      case 'Development':
        return 'Frontend & Mobile';
      case 'Tools & Computer Science':
        return 'Systems & Tooling';
      default:
        return 'Competency';
    }
  };

  return (
    <section id="skills" className="py-20 border-t border-[#EAE8F0] bg-[#FAFAFC] relative overflow-hidden">
      {/* Decorative soft ambient background */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-[#F4F1FF] rounded-full blur-[100px] pointer-events-none -z-10 opacity-70" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badgeText="Capabilities"
          badgeVariant="purple"
          title="Technologies &"
          highlightedText="Tools"
          subtitle="Tools and technologies I use to learn, build and solve problems."
        />

        {/* Four visually attractive skill category cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((cat, idx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <Card className="flex flex-col justify-between h-full group hover:border-[#D6D0F2] transition-all duration-300">
                <div>
                  {/* Card Header with violet icon */}
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#F0EEF6]">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-[#F4F1FF] border border-[#E2DBFA] group-hover:scale-105 transition-transform duration-200">
                        {getIcon(cat.iconName)}
                      </div>
                      <div>
                        <h3 className="font-bold text-[#17172B] text-base group-hover:text-[#7655E8] transition-colors leading-tight">
                          {cat.title}
                        </h3>
                        <span className="text-[10px] font-mono text-[#686879]">
                          {cat.skills.length} skills
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Skills Grid: White pills with soft lavender hover background */}
                  <div className="space-y-2 pt-1">
                    {cat.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[#FAFAFC] border border-[#EAE8F0] text-xs font-mono text-[#17172B] hover:bg-[#F4F1FF] hover:border-[#E2DBFA] hover:text-[#7655E8] transition-all duration-200 group/pill"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#7655E8] shrink-0 opacity-80 group-hover/pill:opacity-100" />
                        <span className="font-medium truncate">{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Footer Tag */}
                <div className="mt-6 pt-3 border-t border-[#F0EEF6] flex items-center justify-between text-[11px] font-mono text-[#686879]">
                  <span>{getCardTag(cat.title)}</span>
                  <span className="text-[#7655E8] font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#7655E8]" />
                    Applied
                  </span>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
