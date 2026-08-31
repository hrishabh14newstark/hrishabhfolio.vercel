import React from 'react';
import { DivisionWrapper } from './DivisionWrapper';
import { PROJECTS_DATA } from '../../data/portfolioData';
import { Project } from '../../types';
import { Star, ExternalLink, Github, Layers } from 'lucide-react';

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
            className="p-4 md:p-5 rounded-xl bg-[#faf8f2] dark:bg-[#141414] border border-[#e8dfcf] dark:border-[#2a261c] hover:border-[#c5a059] dark:hover:border-[#d4af37] shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4 group relative overflow-hidden"
          >
            {/* Top row */}
            <div className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <span className="text-[9px] font-mono uppercase tracking-[0.2em] px-2 py-0.5 rounded bg-white dark:bg-[#1e1e1e] text-[#8c6b23] dark:text-[#d4af37] border border-[#c5a059]/40 dark:border-[#d4af37]/40 font-bold shadow-xs">
                  {project.category}
                </span>

                <div className="flex items-center gap-2">
                  {project.stars && (
                    <span className="flex items-center gap-1 text-[10px] font-mono text-[#8c6b23] dark:text-[#d4af37] bg-white dark:bg-[#1e1e1e] border border-[#c5a059]/50 dark:border-[#d4af37]/50 px-2 py-0.5 rounded font-bold shadow-xs">
                      <Star className="w-3 h-3 fill-[#b89047] dark:fill-[#d4af37] text-[#b89047] dark:text-[#d4af37]" />
                      {project.stars}
                    </span>
                  )}
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-white dark:bg-[#1e1e1e] text-[#555555] dark:text-[#a0a0a0] border border-[#e8dfcf] dark:border-[#2a261c] font-medium">
                    {project.status}
                  </span>
                </div>
              </div>

              <div>
                <h3 className="text-base md:text-lg font-serif font-bold text-[#0a0a0a] dark:text-[#ffffff] group-hover:text-[#8c6b23] dark:group-hover:text-[#d4af37] transition-colors flex items-center gap-2">
                  {project.title}
                </h3>
                <p className="text-xs text-[#8c6b23] dark:text-[#d4af37] font-semibold mt-0.5">
                  {project.tagline}
                </p>
              </div>

              <p className="text-xs text-[#333333] dark:text-[#cccccc] leading-relaxed font-normal">
                {project.description}
              </p>
            </div>

            {/* Architecture detail highlight */}
            {project.metrics && (
              <div className="p-2.5 rounded-lg bg-white dark:bg-[#1c1c1c] border border-[#e8dfcf] dark:border-[#2a261c] text-xs font-mono flex items-center justify-between text-[#333333] dark:text-[#e0e0e0] shadow-xs">
                <span className="text-[10px] text-[#666666] dark:text-[#999999] uppercase tracking-wider font-semibold">Benchmark:</span>
                <span className="text-[#8c6b23] dark:text-[#d4af37] font-bold">{project.metrics}</span>
              </div>
            )}

            {/* Tags & Action Buttons */}
            <div className="space-y-3 pt-1 border-t border-[#e8dfcf] dark:border-[#2a261c]">
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-white dark:bg-[#1e1e1e] text-[#555555] dark:text-[#a0a0a0] border border-[#e8dfcf] dark:border-[#2a261c] font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between gap-2 pt-1">
                <button
                  id={`project-inspect-${project.id}`}
                  onClick={() => onSelectProject(project)}
                  className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#0a0a0a] dark:text-[#f5f5f5] hover:text-[#8c6b23] dark:hover:text-[#d4af37] flex items-center gap-1.5 py-1.5 px-3 rounded-lg bg-white dark:bg-[#1c1c1c] hover:bg-[#faf7f0] dark:hover:bg-[#252525] border-2 border-[#c5a059]/60 dark:border-[#d4af37]/50 hover:border-[#b89047] dark:hover:border-[#d4af37] transition-all active:scale-95 cursor-pointer shadow-xs"
                >
                  <Layers className="w-3.5 h-3.5 text-[#b89047] dark:text-[#d4af37]" />
                  <span>Inspect Architecture</span>
                </button>

                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-lg bg-white dark:bg-[#1e1e1e] hover:bg-[#faf7f0] dark:hover:bg-[#252525] text-[#444444] dark:text-[#aaaaaa] hover:text-[#0a0a0a] dark:hover:text-[#ffffff] border border-[#e8dfcf] dark:border-[#2a261c] transition-colors shadow-xs"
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
                      className="p-1.5 rounded-lg bg-white dark:bg-[#1e1e1e] hover:bg-[#f5eedf] dark:hover:bg-[#252525] text-[#8c6b23] dark:text-[#d4af37] hover:text-[#0a0a0a] dark:hover:text-[#ffffff] border border-[#c5a059]/50 dark:border-[#d4af37]/50 transition-colors shadow-xs"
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
