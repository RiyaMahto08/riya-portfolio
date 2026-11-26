import React from 'react';
import { motion } from 'framer-motion';
import { Award, ShieldCheck, CheckCircle2, Building2 } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { Card } from '../common/Card';
import { Badge } from '../ui/Badge';
import { initialCertifications } from '../../data/portfolioData';

export const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-20 border-t border-[#EAE8F0] bg-[#F4F1FF]/30 relative overflow-hidden">
      {/* Decorative ambient background glows */}
      <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-[#F4F1FF] rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badgeText="Verified Credentials"
          badgeVariant="purple"
          title="Certifications &"
          highlightedText="Learning"
          subtitle="Continuous learning and professional development."
        />

        {/* Two Premium Certification Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {initialCertifications.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="flex"
            >
              <Card className="flex flex-col justify-between w-full h-full p-7 hover:border-[#D6D0F2] transition-all duration-300 group">
                <div className="space-y-4">
                  {/* Header Row: Badge & Platform */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-xl bg-[#F4F1FF] border border-[#E2DBFA] flex items-center justify-center text-[#7655E8] group-hover:scale-105 group-hover:bg-[#7655E8] group-hover:text-white transition-all duration-300 shadow-soft">
                        <Award className="w-5 h-5" />
                      </div>
                      {cert.organisation && (
                        <div className="flex items-center gap-1 text-xs font-mono font-bold text-[#17172B] uppercase tracking-wider">
                          <Building2 className="w-3.5 h-3.5 text-[#7655E8]" />
                          <span>{cert.organisation}</span>
                        </div>
                      )}
                    </div>

                    {/* Platform Badge */}
                    <div className="flex items-center gap-1.5">
                      {cert.platform && (
                        <Badge variant="purple" className="shadow-soft">
                          <span>{cert.platform}</span>
                        </Badge>
                      )}
                      <Badge variant="blue">
                        <span>Cybersecurity</span>
                      </Badge>
                    </div>
                  </div>

                  {/* Certification Title */}
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#17172B] group-hover:text-[#7655E8] transition-colors leading-snug">
                    {cert.name}
                  </h3>

                  {/* Description */}
                  {cert.description && (
                    <p className="text-[#686879] text-sm leading-relaxed">
                      {cert.description}
                    </p>
                  )}
                </div>

                {/* Card Footer: Credential Verified Status */}
                <div className="pt-5 mt-6 border-t border-[#F0EEF6] flex items-center justify-between text-xs font-mono text-[#059669]">
                  <span className="flex items-center gap-1.5 font-semibold">
                    <CheckCircle2 className="w-4 h-4 text-[#059669]" />
                    Completed & Verified
                  </span>
                  <div className="flex items-center gap-1 text-[#7655E8] font-medium">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Skill Validated</span>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
