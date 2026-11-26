import React from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  School,
  BookOpen,
  Calendar,
  MapPin,
  Building2,
  Award,
  Sparkles,
} from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { Card } from '../common/Card';
import { Badge } from '../ui/Badge';
import { educationHistory } from '../../data/portfolioData';

export const Education: React.FC = () => {
  // Helper to render relevant icon per education level
  const getEducationIcon = (type: string) => {
    switch (type) {
      case 'higher-education':
        return <GraduationCap className="w-6 h-6 text-[#7655E8]" />;
      case 'senior-secondary':
        return <School className="w-6 h-6 text-[#7655E8]" />;
      case 'secondary':
        return <BookOpen className="w-6 h-6 text-[#5799EF]" />;
      default:
        return <GraduationCap className="w-6 h-6 text-[#7655E8]" />;
    }
  };

  return (
    <section id="education" className="py-20 border-t border-[#EAE8F0] bg-[#FAFAFC] relative overflow-hidden">
      {/* Decorative ambient background glows */}
      <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-[#F4F1FF] rounded-full blur-[100px] pointer-events-none -z-10 opacity-70" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#EFF6FF] rounded-full blur-[100px] pointer-events-none -z-10 opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badgeText="Academic Background"
          badgeVariant="purple"
          title="Education"
          subtitle="Complete academic journey showcasing undergraduate engineering and school education."
        />

        {/* Three Visually Consistent Education Cards in Chronological Order */}
        <div className="max-w-4xl mx-auto space-y-6">
          {educationHistory.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <Card className="p-6 sm:p-7 hover:border-[#D6D0F2] transition-all duration-300 relative overflow-hidden group">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5">
                  {/* Left: Icon and Core Details */}
                  <div className="flex items-start gap-4 sm:gap-5 flex-1">
                    {/* Education Level Icon Container */}
                    <div className="p-3.5 rounded-2xl bg-[#F4F1FF] border border-[#E2DBFA] text-[#7655E8] shrink-0 group-hover:scale-105 group-hover:bg-[#7655E8] group-hover:text-white transition-all duration-300 shadow-soft">
                      {getEducationIcon(edu.type)}
                    </div>

                    <div className="space-y-2 flex-1">
                      {/* Prominently Highlighted Institution Name */}
                      <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#7655E8] tracking-wider uppercase">
                        {edu.type === 'higher-education' ? (
                          <Building2 className="w-3.5 h-3.5 text-[#7655E8]" />
                        ) : (
                          <School className="w-3.5 h-3.5 text-[#7655E8]" />
                        )}
                        <span>{edu.institution}</span>
                      </div>

                      {/* Degree / Class Title */}
                      <h3 className="text-xl sm:text-2xl font-extrabold text-[#17172B] tracking-tight leading-snug group-hover:text-[#7655E8] transition-colors">
                        {edu.title}
                      </h3>

                      {/* Specialisation (for B.Tech) */}
                      {edu.specialisation && (
                        <div className="flex items-center gap-2 text-sm sm:text-base font-semibold text-[#4B4B61]">
                          <Sparkles className="w-4 h-4 text-[#7655E8]" />
                          <span>Specialisation: {edu.specialisation}</span>
                        </div>
                      )}

                      {/* Board (for Senior Secondary and Secondary) */}
                      {edu.board && (
                        <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#4B4B61]">
                          <Award className="w-4 h-4 text-[#5799EF]" />
                          <span>Board: {edu.board}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right: Duration or Location Badge */}
                  <div className="shrink-0 self-start">
                    {edu.duration ? (
                      <div className="flex items-center gap-1.5 text-xs font-mono text-[#7655E8] bg-[#F4F1FF] px-3.5 py-1.5 rounded-full border border-[#E2DBFA] font-semibold shadow-soft">
                        <Calendar className="w-3.5 h-3.5 text-[#7655E8]" />
                        <span>{edu.duration}</span>
                      </div>
                    ) : edu.location ? (
                      <div className="flex items-center gap-1.5 text-xs font-mono text-[#686879] bg-[#FAFAFC] px-3.5 py-1.5 rounded-full border border-[#EAE8F0] font-medium shadow-soft">
                        <MapPin className="w-3.5 h-3.5 text-[#686879]" />
                        <span>{edu.location}</span>
                      </div>
                    ) : null}
                  </div>
                </div>

                {/* Card Category Tag Footer */}
                <div className="mt-5 pt-4 border-t border-[#F0EEF6] flex items-center justify-between text-xs font-mono text-[#686879]">
                  <span className="text-[#17172B] font-medium">
                    {edu.type === 'higher-education'
                      ? 'Undergraduate Degree Program'
                      : edu.type === 'senior-secondary'
                      ? 'High School Qualification (10+2)'
                      : 'Secondary School Certification (10th)'}
                  </span>
                  <Badge variant={edu.type === 'higher-education' ? 'purple' : 'neutral'}>
                    {edu.type === 'higher-education' ? 'Current Study' : 'Completed'}
                  </Badge>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
