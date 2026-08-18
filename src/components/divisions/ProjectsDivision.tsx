import React from 'react';
import { motion } from 'motion/react';
import { DivisionWrapper } from './DivisionWrapper';
import { PROJECTS_DATA } from '../../data/portfolioData';
import { Project } from '../../types';
import { FolderGit2, Star, ExternalLink, Github, ArrowUpRight, Zap, Layers, Sparkles } from 'lucide-react';

interface ProjectsDivisionProps {
  onSelectProject: (project: Project) => void;
}

export const ProjectsDivision: React.FC<ProjectsDivisionProps> = ({ onSelectProject }) => {
  return (
    <DivisionWrapper
      id="projects"
      title="PROJECTS"
      subtitle="Production AI deployments, open-source repositories & edge engines"
      iconName="FolderGit2"
      badgeText="PRODUCTION REPOSITORIES"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {PROJECTS_DATA.map((project) => (
          <div
            key={project.id}
            className="p-4 md:p-5 rounded-xl bg-[#faf8f2] border border-[#e8dfcf] hover:border-[#c5a059] shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4 group relative overflow-hidden"
          >
            {/* Top row */}
            <div className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <span className="text-[9px] font-mono uppercase tracking-[0.2em] px-2 py-0.5 rounded bg-white text-[#8c6b23] border border-[#c5a059]/40 font-bold shadow-xs">
                  {project.category}
                </span>

                <div className="flex items-center gap-2">
                  {project.stars && (
                    <span className="flex items-center gap-1 text-[10px] font-mono text-[#8c6b23] bg-white border border-[#c5a059]/50 px-2 py-0.5 rounded font-bold shadow-xs">
                      <Star className="w-3 h-3 fill-[#b89047] text-[#b89047]" />
                      {project.stars}
                    </span>
                  )}
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-white text-[#555555] border border-[#e8dfcf] font-medium">
                    {project.status}
                  </span>
                </div>
              </div>

              <div>
                <h3 className="text-base md:text-lg font-serif font-bold text-[#0a0a0a] group-hover:text-[#8c6b23] transition-colors flex items-center gap-2">
                  {project.title}
                </h3>
                <p className="text-xs text-[#8c6b23] font-semibold mt-0.5">
                  {project.tagline}
                </p>
              </div>

              <p className="text-xs text-[#333333] leading-relaxed font-normal">
                {project.description}
              </p>
            </div>

            {/* Architecture detail highlight */}
            {project.metrics && (
              <div className="p-2.5 rounded-lg bg-white border border-[#e8dfcf] text-xs font-mono flex items-center justify-between text-[#333333] shadow-xs">
                <span className="text-[10px] text-[#666666] uppercase tracking-wider font-semibold">Benchmark:</span>
                <span className="text-[#8c6b23] font-bold">{project.metrics}</span>
              </div>
            )}

            {/* Tags & Action Buttons */}
            <div className="space-y-3 pt-1 border-t border-[#e8dfcf]">
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-white text-[#555555] border border-[#e8dfcf] font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between gap-2 pt-1">
                <button
                  id={`project-inspect-${project.id}`}
                  onClick={() => onSelectProject(project)}
                  className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#0a0a0a] hover:text-[#8c6b23] flex items-center gap-1.5 py-1.5 px-3 rounded-lg bg-white hover:bg-[#faf7f0] border-2 border-[#c5a059]/60 hover:border-[#b89047] transition-all active:scale-95 cursor-pointer shadow-xs"
                >
                  <Layers className="w-3.5 h-3.5 text-[#b89047]" />
                  <span>Inspect Architecture</span>
                </button>

                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-lg bg-white hover:bg-[#faf7f0] text-[#444444] hover:text-[#0a0a0a] border border-[#e8dfcf] transition-colors shadow-xs"
                      title="GitHub Repository"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-lg bg-white hover:bg-[#f5eedf] text-[#8c6b23] hover:text-[#0a0a0a] border border-[#c5a059]/50 transition-colors shadow-xs"
                      title="Live Preview / Documentation"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </DivisionWrapper>
  );
};
