import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Linkedin,
  Github,
  MapPin,
  ExternalLink,
  Copy,
  Check,
  ArrowUpRight,
} from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { Card } from '../common/Card';
import { Badge } from '../ui/Badge';
import { personalInfo } from '../../data/portfolioData';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="py-20 border-t border-[#EAE8F0] bg-[#F4F1FF]/30 relative overflow-hidden">
      {/* Decorative ambient background glows */}
      <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-[#F4F1FF] rounded-full blur-[100px] pointer-events-none -z-10 opacity-70" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#EFF6FF] rounded-full blur-[100px] pointer-events-none -z-10 opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badgeText="Communication"
          badgeVariant="purple"
          title="Let's"
          highlightedText="Connect"
          subtitle="Have an opportunity, a project idea, or simply want to connect? I'd love to hear from you."
          align="center"
        />

        {/* Clean Centered 4-Card Contact Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {/* Card 1: Email */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="flex"
          >
            <Card className="w-full flex flex-col justify-between p-6 sm:p-7 hover:border-[#D6D0F2] transition-all duration-300 group">
              <div className="space-y-4">
                {/* Icon Container */}
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl bg-[#F4F1FF] text-[#7655E8] border border-[#E2DBFA] shadow-soft group-hover:scale-105 group-hover:bg-[#7655E8] group-hover:text-white transition-all duration-300">
                    <Mail className="w-6 h-6" />
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    title="Copy email address"
                    className="p-2 rounded-xl text-[#686879] hover:text-[#7655E8] hover:bg-[#F4F1FF] transition-colors"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-[#059669]" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Details */}
                <div className="space-y-1">
                  <span className="text-xs font-mono font-bold text-[#7655E8] uppercase tracking-wider block">
                    Email Address
                  </span>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-base font-bold text-[#17172B] group-hover:text-[#7655E8] transition-colors break-all block"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              {/* Action Link */}
              <div className="pt-4 mt-5 border-t border-[#F0EEF6]">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#7655E8] hover:underline"
                >
                  <span>Send an Email</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </Card>
          </motion.div>

          {/* Card 2: LinkedIn */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex"
          >
            <Card className="w-full flex flex-col justify-between p-6 sm:p-7 hover:border-[#D6D0F2] transition-all duration-300 group">
              <div className="space-y-4">
                {/* Icon Container */}
                <div className="p-3 rounded-2xl bg-[#EFF6FF] text-[#5799EF] border border-[#DBEAFE] shadow-soft w-fit group-hover:scale-105 group-hover:bg-[#5799EF] group-hover:text-white transition-all duration-300">
                  <Linkedin className="w-6 h-6" />
                </div>

                {/* Details */}
                <div className="space-y-1">
                  <span className="text-xs font-mono font-bold text-[#5799EF] uppercase tracking-wider block">
                    LinkedIn
                  </span>
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="text-base font-bold text-[#17172B] group-hover:text-[#7655E8] transition-colors block"
                  >
                    in/riyamahto
                  </a>
                </div>
              </div>

              {/* Action Link */}
              <div className="pt-4 mt-5 border-t border-[#F0EEF6]">
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#5799EF] hover:underline"
                >
                  <span>Connect Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </Card>
          </motion.div>

          {/* Card 3: GitHub */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="flex"
          >
            <Card className="w-full flex flex-col justify-between p-6 sm:p-7 hover:border-[#D6D0F2] transition-all duration-300 group">
              <div className="space-y-4">
                {/* Icon Container */}
                <div className="p-3 rounded-2xl bg-[#F4F1FF] text-[#7655E8] border border-[#E2DBFA] shadow-soft w-fit group-hover:scale-105 group-hover:bg-[#7655E8] group-hover:text-white transition-all duration-300">
                  <Github className="w-6 h-6" />
                </div>

                {/* Details */}
                <div className="space-y-1">
                  <span className="text-xs font-mono font-bold text-[#7655E8] uppercase tracking-wider block">
                    GitHub
                  </span>
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-base font-bold text-[#17172B] group-hover:text-[#7655E8] transition-colors block"
                  >
                    RiyaMahto08
                  </a>
                </div>
              </div>

              {/* Action Link */}
              <div className="pt-4 mt-5 border-t border-[#F0EEF6]">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#7655E8] hover:underline"
                >
                  <span>View Repositories</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </Card>
          </motion.div>

          {/* Card 4: Location */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="flex"
          >
            <Card className="w-full flex flex-col justify-between p-6 sm:p-7 hover:border-[#D6D0F2] transition-all duration-300 group">
              <div className="space-y-4">
                {/* Icon Container */}
                <div className="p-3 rounded-2xl bg-[#EFF6FF] text-[#5799EF] border border-[#DBEAFE] shadow-soft w-fit group-hover:scale-105 group-hover:bg-[#5799EF] group-hover:text-white transition-all duration-300">
                  <MapPin className="w-6 h-6" />
                </div>

                {/* Details */}
                <div className="space-y-1">
                  <span className="text-xs font-mono font-bold text-[#5799EF] uppercase tracking-wider block">
                    Location
                  </span>
                  <h4 className="text-base font-bold text-[#17172B]">
                    Faridabad, Delhi NCR, India
                  </h4>
                </div>
              </div>

              {/* Status Badge */}
              <div className="pt-4 mt-5 border-t border-[#F0EEF6]">
                <Badge variant="purple" className="shadow-soft text-[10px]">
                  <span>Open to Remote & Onsite</span>
                </Badge>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
