import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, CheckCircle2, Building2, Briefcase, Code2, ShieldCheck, Binary } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { Card } from '../common/Card';
import { initialExperience } from '../../data/portfolioData';

export const Experience: React.FC = () => {
  // Helper to provide a relevant thematic icon per role
  const getRoleIcon = (role: string) => {
    if (role.toLowerCase().includes('frontend')) {
      return <Code2 className="w-3.5 h-3.5 text-[#7655E8]" />;
    }
    if (role.toLowerCase().includes('cyber') || role.toLowerCase().includes('security')) {
      return <ShieldCheck className="w-3.5 h-3.5 text-[#7655E8]" />;
    }
    return <Binary className="w-3.5 h-3.5 text-[#5799EF]" />;
  };

  return (
    <section id="experience" className="py-20 border-t border-[#EAE8F0] bg-[#F4F1FF]/30 relative overflow-hidden">
      {/* Decorative ambient background glows */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-[#F4F1FF] rounded-full blur-[100px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-[#EFF6FF] rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badgeText="Career Journey"
          badgeVariant="purple"
          title="Where I've"
          highlightedText="Worked"
          subtitle="Professional experiences that have helped me develop technical skills and gain practical industry exposure."
        />

        {/* Elegant Vertical Timeline Container */}
        <div className="max-w-4xl mx-auto relative pl-8 sm:pl-12">
          {/* Subtle Violet Vertical Timeline Line */}
          <div className="absolute left-3.5 sm:left-5 top-5 bottom-6 w-[2px] bg-gradient-to-b from-[#7655E8] via-[#7655E8]/40 to-[#E2DBFA]" />

          <div className="space-y-10">
            {initialExperience.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.12 }}
                className="relative"
              >
                {/* Circular Timeline Indicator */}
                <div className="absolute -left-8 sm:-left-12 top-6 w-8 h-8 rounded-full bg-white border-[3px] border-[#7655E8] shadow-md flex items-center justify-center -translate-x-[2px] group-hover:scale-110 transition-transform bg-gradient-to-br from-white to-[#F4F1FF]">
                  {getRoleIcon(exp.role)}
                </div>

                {/* White Experience Card */}
                <Card className="relative overflow-hidden group hover:border-[#D6D0F2] transition-all duration-300 p-6 sm:p-7">
                  {/* Header Row: Organisation & Position, Date & Location */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-5 pb-5 border-b border-[#F0EEF6]">
                    <div className="space-y-1.5 flex-1">
                      {/* Prominent Organisation Name */}
                      <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#7655E8] tracking-wide">
                        <Building2 className="w-3.5 h-3.5 text-[#7655E8] shrink-0" />
                        <span className="truncate">{exp.company}</span>
                      </div>

                      {/* Position Title */}
                      <h3 className="text-xl sm:text-2xl font-extrabold text-[#17172B] tracking-tight group-hover:text-[#7655E8] transition-colors flex items-center gap-2">
                        <span>{exp.role}</span>
                      </h3>

                      {/* Location Badge */}
                      <div className="flex items-center gap-1.5 text-xs font-mono text-[#686879] pt-0.5">
                        <MapPin className="w-3.5 h-3.5 text-[#686879] shrink-0" />
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    {/* Date Badge */}
                    <div className="flex items-center gap-1.5 text-xs font-mono text-[#7655E8] bg-[#F4F1FF] px-3.5 py-1.5 rounded-full border border-[#E2DBFA] font-semibold shrink-0 self-start shadow-soft">
                      <Calendar className="w-3.5 h-3.5 text-[#7655E8]" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  {/* Responsibilities & Impact */}
                  <div className="space-y-2.5 mb-5">
                    {exp.description.map((item, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#4B4B61] leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-[#7655E8] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Technologies Used */}
                  {exp.technologies && exp.technologies.length > 0 && (
                    <div className="pt-4 border-t border-[#F0EEF6] flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] font-mono text-[#686879] mr-1 flex items-center gap-1">
                        <Briefcase className="w-3 h-3 text-[#7655E8]" />
                        Focus:
                      </span>
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs font-mono px-2.5 py-1 rounded-md bg-[#FAFAFC] text-[#17172B] border border-[#EAE8F0] font-medium hover:bg-[#F4F1FF] hover:text-[#7655E8] hover:border-[#E2DBFA] transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
