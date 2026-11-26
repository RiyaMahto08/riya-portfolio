import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Lock,
  Car,
  Github,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Activity,
  X,
  FileCode,
  Server,
  KeyRound,
  FileCheck,
} from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { Card } from '../common/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../common/Button';
import { initialProjects } from '../../data/portfolioData';
import { Project } from '../../types';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Custom visual illustration / screenshot renderer for each project
  const renderProjectVisual = (project: Project) => {
    switch (project.id) {
      case 'seccloud':
        return (
          <div className="relative w-full h-56 sm:h-64 bg-gradient-to-br from-[#F4F1FF] via-[#FFFFFF] to-[#EFF6FF] rounded-xl border border-[#EAE8F0] p-4 flex flex-col justify-between overflow-hidden group-hover:scale-[1.01] transition-transform duration-300">
            {/* Top Bar with cryptographic scheme label */}
            <div className="flex items-center justify-between z-10">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-white border border-[#E2DBFA] shadow-soft">
                  <KeyRound className="w-3.5 h-3.5 text-[#7655E8]" />
                </div>
                <span className="text-[11px] font-mono font-semibold text-[#17172B]">
                  Convergent MLE Protocol
                </span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white text-[#7655E8] border border-[#E2DBFA] font-medium shadow-soft">
                AES-256-GCM + HMAC
              </span>
            </div>

            {/* Cryptographic Workflow Diagram */}
            <div className="my-auto grid grid-cols-3 gap-2 items-center text-center z-10 pt-2">
              {/* Step 1: Plaintext */}
              <div className="bg-white/90 p-2.5 rounded-xl border border-[#EAE8F0] shadow-soft flex flex-col items-center">
                <FileCode className="w-5 h-5 text-[#5799EF] mb-1" />
                <span className="text-[10px] font-mono font-bold text-[#17172B]">Plaintext File</span>
                <span className="text-[9px] font-mono text-[#686879]">M → H(M) = K</span>
              </div>

              {/* Arrow + Transform */}
              <div className="flex flex-col items-center justify-center">
                <div className="w-full flex items-center justify-center">
                  <div className="h-[2px] w-full bg-gradient-to-r from-[#5799EF] to-[#7655E8]" />
                  <Lock className="w-4 h-4 text-[#7655E8] shrink-0 mx-1" />
                  <div className="h-[2px] w-full bg-gradient-to-r from-[#7655E8] to-[#5799EF]" />
                </div>
                <span className="text-[9px] font-mono text-[#7655E8] font-semibold mt-1">
                  Encrypt-then-MAC
                </span>
              </div>

              {/* Step 2: Encrypted Cloud Chunk */}
              <div className="bg-white/90 p-2.5 rounded-xl border border-[#E2DBFA] shadow-soft flex flex-col items-center">
                <Server className="w-5 h-5 text-[#7655E8] mb-1" />
                <span className="text-[10px] font-mono font-bold text-[#17172B]">Deduplicated</span>
                <span className="text-[9px] font-mono text-[#059669] font-medium">Ciphertext + Tag</span>
              </div>
            </div>

            {/* Bottom Status Ribbon */}
            <div className="flex items-center justify-between pt-2 border-t border-[#EAE8F0] text-[10px] font-mono z-10">
              <span className="text-[#059669] flex items-center gap-1 font-medium">
                <CheckCircle2 className="w-3 h-3" />
                Zero-External Dependencies
              </span>
              <span className="text-[#686879]">Client-Side Confidentiality</span>
            </div>
          </div>
        );

      case 'siem-threat-detection':
        return (
          <div className="relative w-full h-56 sm:h-64 bg-[#0D0F18] rounded-xl border border-[#EAE8F0] overflow-hidden group/img flex items-center justify-center p-2 group-hover:scale-[1.01] transition-transform duration-300">
            {/* Splunk SIEM Dashboard Screenshot */}
            <img
              src="/images/SIEM.jpg"
              alt="Splunk SIEM Threat Detection & Monitoring Dashboard"
              className="w-full h-full object-contain rounded-lg transition-transform duration-300 group-hover/img:scale-[1.02]"
              loading="lazy"
            />
            {/* Top Left Badge */}
            <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#17172B]/85 backdrop-blur-sm border border-slate-700/60 text-[10px] font-mono text-slate-200 font-semibold shadow-soft flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-[#5799EF]" />
              <span>Splunk SIEM Dashboard</span>
            </div>
            {/* Top Right Live Badge */}
            <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-emerald-500/20 backdrop-blur-sm border border-emerald-500/40 text-[10px] font-mono text-emerald-400 font-medium flex items-center gap-1 shadow-soft">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Live Monitoring
            </div>
          </div>
        );

      case 'fuelguard':
        return (
          <div className="relative w-full h-56 sm:h-64 bg-gradient-to-br from-[#FAFAFC] via-[#F4F1FF]/80 to-[#EFF6FF] rounded-xl border border-[#EAE8F0] p-3 flex items-center justify-center overflow-hidden group/fg group-hover:scale-[1.01] transition-transform duration-300">
            {/* Side-by-side Dual Screenshot Gallery Composition */}
            <div className="relative w-full h-full flex items-center justify-center gap-3 sm:gap-6 px-1">
              {/* Screenshot 1 */}
              <div className="relative h-full flex flex-col items-center">
                <div className="relative h-full flex items-center justify-center bg-white rounded-xl border border-[#E2DBFA] shadow-soft p-1 overflow-hidden transition-all duration-300 group-hover/fg:scale-[1.02]">
                  <img
                    src="/images/fuelguard1.png"
                    alt="FuelGuard Mobile Screen 1 - Telemetry & Calibration"
                    className="h-full w-auto max-w-full object-contain rounded-lg"
                    loading="lazy"
                  />
                </div>
                <span className="absolute bottom-1 px-2 py-0.5 rounded-md bg-[#17172B]/80 backdrop-blur-xs text-[9px] font-mono text-white font-medium border border-white/20 shadow-sm pointer-events-none">
                  Screen 1 • Telemetry
                </span>
              </div>

              {/* Screenshot 2 */}
              <div className="relative h-full flex flex-col items-center">
                <div className="relative h-full flex items-center justify-center bg-white rounded-xl border border-[#E2DBFA] shadow-soft p-1 overflow-hidden transition-all duration-300 group-hover/fg:scale-[1.02]">
                  <img
                    src="/images/fuelguard2.png"
                    alt="FuelGuard Mobile Screen 2 - Verification & Audit"
                    className="h-full w-auto max-w-full object-contain rounded-lg"
                    loading="lazy"
                  />
                </div>
                <span className="absolute bottom-1 px-2 py-0.5 rounded-md bg-[#7655E8]/90 backdrop-blur-xs text-[9px] font-mono text-white font-medium border border-[#E2DBFA]/40 shadow-sm pointer-events-none">
                  Screen 2 • Verification
                </span>
              </div>
            </div>

            {/* Top Left Tag */}
            <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-white/90 backdrop-blur-sm border border-[#E2DBFA] text-[10px] font-mono text-[#7655E8] font-semibold shadow-soft">
              SIH 2026 Presentation
            </div>
          </div>
        );

      case 'car-service-booking':
        return (
          <div className="relative w-full h-56 sm:h-64 bg-gradient-to-br from-[#FAFAFC] via-[#EFF6FF]/60 to-[#F4F1FF] rounded-xl border border-[#EAE8F0] p-3 flex items-center justify-center overflow-hidden group/car group-hover:scale-[1.01] transition-transform duration-300">
            {/* Single Mobile App Interface */}
            <div className="relative h-full flex items-center justify-center">
              <div className="relative h-full flex items-center justify-center bg-white rounded-xl border border-[#E2DBFA] shadow-soft p-1 overflow-hidden transition-all duration-300 group-hover/car:scale-[1.02]">
                <img
                  src="/images/car.png"
                  alt="Car Service Booking App Flutter Interface"
                  className="h-full w-auto max-w-full object-contain rounded-lg"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Top Left Tag */}
            <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-white/90 backdrop-blur-sm border border-[#E2DBFA] text-[10px] font-mono text-[#5799EF] font-semibold shadow-soft flex items-center gap-1">
              <Car className="w-3 h-3 text-[#5799EF]" />
              <span>Flutter Mobile App</span>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section id="projects" className="py-20 border-t border-[#EAE8F0] bg-[#FAFAFC] relative overflow-hidden">
      {/* Decorative ambient background */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[300px] bg-[#F4F1FF] rounded-full blur-[100px] pointer-events-none -z-10 opacity-70" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badgeText="Portfolio Showcase"
          badgeVariant="purple"
          title="Things I've"
          highlightedText="Built"
          subtitle="A collection of projects where I've explored cybersecurity, software development and practical problem-solving."
        />

        {/* Responsive Two-Column Project Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {initialProjects.map((project, idx) => {
            const isFeatured = project.featured;

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="flex"
              >
                <Card
                  className={`w-full flex flex-col justify-between group transition-all duration-300 ${isFeatured
                      ? 'border-[#D6D0F2] ring-1 ring-[#7655E8]/20 shadow-card hover:shadow-card-hover'
                      : 'hover:border-[#D6D0F2]'
                    }`}
                >
                  <div className="space-y-4">
                    {/* Visual Screenshot / Diagram Mockup */}
                    {renderProjectVisual(project)}

                    {/* Category Header Row + Featured Badge */}
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-xs font-mono font-semibold text-[#7655E8] tracking-wide">
                        {project.category}
                      </span>

                      {isFeatured && (
                        <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#F4F1FF] text-[#7655E8] border border-[#E2DBFA] text-[10px] font-mono font-bold tracking-wider uppercase shadow-soft">
                          <Sparkles className="w-3 h-3 text-[#5799EF]" />
                          <span>FEATURED PROJECT</span>
                        </div>
                      )}
                    </div>

                    {/* Project Title */}
                    <div>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-[#17172B] group-hover:text-[#7655E8] transition-colors leading-snug">
                        {project.title}
                      </h3>
                    </div>

                    {/* Short Description */}
                    <p className="text-[#686879] text-sm leading-relaxed">
                      {project.description}
                    </p>

                    {/* Key Features if available */}
                    {project.features && project.features.length > 0 && (
                      <div className="space-y-1.5 pt-1">
                        <span className="text-xs font-mono uppercase tracking-wider text-[#17172B] font-semibold block">
                          Key Features:
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                          {project.features.map((feat, i) => (
                            <div key={i} className="flex items-center gap-2 text-xs text-[#4B4B61]">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#7655E8] shrink-0" />
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Technology Badges in Violet/Lavender */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs font-mono px-2.5 py-1 rounded-md bg-[#F4F1FF] text-[#7655E8] border border-[#E2DBFA] font-medium transition-colors hover:bg-[#EAE8F0]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Action Buttons: GitHub & View Details */}
                  <div className="pt-6 mt-6 border-t border-[#F0EEF6] flex items-center justify-between gap-3">
                    {/* GitHub Button: Disabled placeholder or direct link as requested */}
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono font-semibold text-[#17172B] bg-[#FAFAFC] border border-[#EAE8F0] hover:bg-[#F4F1FF] hover:border-[#E2DBFA] hover:text-[#7655E8] transition-all"
                      >
                        <Github className="w-4 h-4" />
                        <span>Source Code</span>
                      </a>
                    ) : (
                      <button
                        disabled
                        title="Repository code is private or available on academic/professional request"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono font-medium text-[#686879] bg-[#FAFAFC] border border-[#EAE8F0] opacity-80 cursor-not-allowed"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Code on Request</span>
                      </button>
                    )}

                    {/* View Details Button: Opens interactive dedicated modal view */}
                    <Button
                      variant="primary"
                      size="sm"
                      icon={<ArrowRight className="w-3.5 h-3.5" />}
                      iconPosition="right"
                      onClick={() => setSelectedProject(project)}
                    >
                      View Details
                    </Button>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* ================= DEDICATED PROJECT DETAIL MODAL ================= */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="fixed inset-0 bg-[#17172B]/60 backdrop-blur-sm"
              />

              {/* Modal Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="relative w-full max-w-2xl bg-white rounded-2xl border border-[#EAE8F0] shadow-2xl p-6 sm:p-8 z-10 max-h-[90vh] overflow-y-auto"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-5 right-5 p-2 rounded-xl text-[#686879] hover:text-[#17172B] hover:bg-[#F4F1FF] transition-colors"
                  aria-label="Close details"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Modal Header */}
                <div className="space-y-2 mb-6 pr-8">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-semibold text-[#7655E8]">
                      {selectedProject.category}
                    </span>
                    {selectedProject.featured && (
                      <Badge variant="purple">FEATURED</Badge>
                    )}
                  </div>

                  <h3 className="text-2xl font-extrabold text-[#17172B] leading-tight">
                    {selectedProject.title}
                  </h3>
                  {selectedProject.tagline && (
                    <p className="text-xs font-mono text-[#7655E8] font-semibold">
                      {selectedProject.tagline}
                    </p>
                  )}
                </div>

                {/* Modal Visual Mockup Preview */}
                <div className="mb-6">
                  {renderProjectVisual(selectedProject)}
                </div>

                {/* Detailed Overview */}
                <div className="space-y-5 text-sm text-[#4B4B61]">
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[#17172B] font-bold mb-2">
                      Project Overview
                    </h4>
                    <p className="leading-relaxed">
                      {selectedProject.details?.overview || selectedProject.description}
                    </p>
                  </div>

                  {/* Architecture & Workflow Breakdown */}
                  {selectedProject.details?.architectureOrWorkflow && (
                    <div>
                      <h4 className="text-xs font-mono uppercase tracking-wider text-[#17172B] font-bold mb-2">
                        Technical Architecture & Workflow
                      </h4>
                      <div className="space-y-2">
                        {selectedProject.details.architectureOrWorkflow.map((item, idx) => (
                          <div key={idx} className="flex items-start gap-2.5 text-xs text-[#4B4B61]">
                            <CheckCircle2 className="w-4 h-4 text-[#7655E8] shrink-0 mt-0.5" />
                            <span className="leading-relaxed">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Key Outcomes */}
                  {selectedProject.details?.outcomes && (
                    <div>
                      <h4 className="text-xs font-mono uppercase tracking-wider text-[#17172B] font-bold mb-2">
                        Key Outcomes
                      </h4>
                      <div className="space-y-1.5">
                        {selectedProject.details.outcomes.map((item, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-[#059669]">
                            <FileCheck className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                            <span className="leading-relaxed">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Technologies Used */}
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[#17172B] font-bold mb-2">
                      Technologies & Methods
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs font-mono px-2.5 py-1 rounded-md bg-[#F4F1FF] text-[#7655E8] border border-[#E2DBFA] font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="mt-8 pt-4 border-t border-[#F0EEF6] flex items-center justify-between gap-3">
                  {selectedProject.githubUrl ? (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-semibold text-[#17172B] bg-[#FAFAFC] border border-[#EAE8F0] hover:bg-[#F4F1FF] hover:border-[#E2DBFA] hover:text-[#7655E8] transition-all"
                    >
                      <Github className="w-4 h-4" />
                      <span>View GitHub Repository</span>
                    </a>
                  ) : (
                    <span className="text-xs font-mono text-[#686879]">
                      Code available on request
                    </span>
                  )}
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setSelectedProject(null)}
                  >
                    Close
                  </Button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
