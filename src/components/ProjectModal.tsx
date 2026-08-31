import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../types';
import { X, ExternalLink, Github, Layers, CheckCircle } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="w-full max-w-2xl bg-white dark:bg-[#121212] border-2 border-[#c5a059]/40 dark:border-[#d4af37]/40 rounded-2xl shadow-2xl overflow-hidden relative my-8"
        >
          {/* Header Bar */}
          <div className="p-5 bg-[#faf8f2] dark:bg-[#181818] border-b border-[#e8dfcf] dark:border-[#2a261c] flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-white dark:bg-[#222222] text-[#8c6b23] dark:text-[#d4af37] border border-[#c5a059]/40 dark:border-[#d4af37]/40 font-bold shadow-xs">
                  {project.category}
                </span>
                <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-white dark:bg-[#222222] text-[#555555] dark:text-[#aaaaaa] border border-[#e8dfcf] dark:border-[#332e22] font-medium">
                  {project.status}
                </span>
              </div>
              <h3 className="text-xl font-serif font-bold text-[#0a0a0a] dark:text-[#ffffff]">{project.title}</h3>
              <p className="text-xs text-[#8c6b23] dark:text-[#d4af37] font-semibold mt-0.5">{project.tagline}</p>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white dark:bg-[#222222] hover:bg-[#f5eedf] dark:hover:bg-[#2d2d2d] text-[#555555] dark:text-[#aaaaaa] hover:text-[#0a0a0a] dark:hover:text-[#ffffff] border border-[#e8dfcf] dark:border-[#332e22] transition-colors cursor-pointer shadow-xs"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Content */}
          <div className="p-5 md:p-6 space-y-5 max-h-[70vh] overflow-y-auto custom-scrollbar">
            {/* Overview */}
            <div className="space-y-2">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#666666] dark:text-[#a0a0a0]">
                System Overview
              </h4>
              <p className="text-xs md:text-sm text-[#333333] dark:text-[#cccccc] leading-relaxed font-normal">
                {project.fullOverview}
              </p>
            </div>

            {/* Architecture breakdown */}
            <div className="space-y-2.5">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#666666] dark:text-[#a0a0a0] flex items-center gap-2">
                <Layers className="w-3.5 h-3.5 text-[#b89047] dark:text-[#d4af37]" />
                <span>Architectural Design & Engineering</span>
              </h4>
              <div className="space-y-2">
                {project.architectureDetails.map((detail, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-[#faf8f2] dark:bg-[#181818] border border-[#e8dfcf] dark:border-[#2a261c] text-xs text-[#333333] dark:text-[#cccccc] flex items-start gap-2.5 font-normal shadow-xs"
                  >
                    <CheckCircle className="w-4 h-4 text-[#b89047] dark:text-[#d4af37] mt-0.5 flex-shrink-0" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Metrics & Benchmark */}
            {project.metrics && (
              <div className="p-3.5 rounded-xl bg-[#faf8f2] dark:bg-[#181818] border border-[#c5a059]/40 dark:border-[#d4af37]/40 flex items-center justify-between shadow-xs">
                <div>
                  <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-[#666666] dark:text-[#a0a0a0] block">
                    Verified Benchmark Metric
                  </span>
                  <span className="text-xs text-[#555555] dark:text-[#888888] font-normal">Measured across production runs</span>
                </div>
                <span className="font-mono text-xs font-bold text-[#8c6b23] dark:text-[#d4af37] bg-white dark:bg-[#222222] px-2.5 py-1 rounded border border-[#c5a059]/50 dark:border-[#d4af37]/50 shadow-xs">
                  {project.metrics}
                </span>
              </div>
            )}

            {/* Tech stack */}
            <div className="space-y-2">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#666666] dark:text-[#a0a0a0]">
                Technologies & Frameworks
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((t, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#faf8f2] dark:bg-[#1c1c1c] text-[#555555] dark:text-[#aaaaaa] border border-[#e8dfcf] dark:border-[#2a261c] font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Footer actions */}
          <div className="p-4 bg-[#faf8f2] dark:bg-[#181818] border-t border-[#e8dfcf] dark:border-[#2a261c] flex items-center justify-between">
            <button
              onClick={onClose}
              className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#666666] dark:text-[#aaaaaa] hover:text-[#0a0a0a] dark:hover:text-[#ffffff] px-3 py-2 cursor-pointer"
            >
              Close
            </button>

            <div className="flex items-center gap-2">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-[#222222] hover:bg-[#f5eedf] dark:hover:bg-[#2d2d2d] text-[#0a0a0a] dark:text-[#ffffff] text-xs font-bold border border-[#e8dfcf] dark:border-[#332e22] transition-all shadow-xs"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub Repository</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#c5a059] dark:bg-[#d4af37] hover:bg-[#b89047] dark:hover:bg-[#e5c158] text-[#0a0a0a] text-xs font-bold transition-all shadow-md border border-[#b89047] dark:border-[#d4af37]"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open System</span>
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
