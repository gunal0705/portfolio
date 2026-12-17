import { X, ArrowRight, CheckCircle2, Layers, Award } from 'lucide-react';
import type { ProjectItem } from '../data/resumeData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#101B35]/50 p-4 backdrop-blur-md dark:bg-[#05091B]/80"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="glass-panel max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#2878E7]/35 p-6 md:p-8 dark:border-[#00E5FF]/35"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-[#2878E7]/35 bg-[#2878E7]/10 px-3 py-0.5 font-mono text-[11px] text-[#2878E7] dark:border-[#00E5FF]/35 dark:bg-[#00E5FF]/12 dark:text-[#00E5FF]">
                {project.category}
              </span>
              <span className="rounded-full border border-[#059B78]/35 bg-[#059B78]/10 px-3 py-0.5 font-mono text-[11px] text-[#059B78] dark:border-[#00D9A0]/35 dark:bg-[#00D9A0]/12 dark:text-[#00D9A0]">
                {project.impactMetric}
              </span>
            </div>
            <h3 className="text-gradient-ai font-display text-2xl font-bold">{project.title}</h3>
            <p className="mt-1 text-xs font-mono text-[#64748B] dark:text-[#8292AF]">
              {project.role} · {project.company} · {project.period}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[#DCE5F2] p-2 text-[#64748B] hover:bg-[#EDF2FA] hover:text-[#101B35] dark:border-[rgba(115,155,220,0.20)] dark:text-[#8292AF] dark:hover:bg-[#111D39] dark:hover:text-[#F5F7FF] cursor-pointer"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#475569] dark:text-[#B5C1DA]">{project.description}</p>

        {/* Architecture Flow */}
        <div className="glass-elevated mt-6 rounded-2xl p-4">
          <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#009FBD] dark:text-[#00E5FF]">
            <Layers className="h-3.5 w-3.5" /> System Architecture Flow
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {project.architectureNodes.map((node, idx) => (
              <div key={node} className="flex items-center gap-2">
                <span className="rounded-xl border border-[#8050D8]/30 bg-[#8050D8]/10 px-3 py-1.5 text-xs font-medium text-[#8050D8] dark:border-[#963CFF]/35 dark:bg-[#963CFF]/15 dark:text-[#B66CFF]">
                  {node}
                </span>
                {idx < project.architectureNodes.length - 1 && (
                  <ArrowRight className="h-3.5 w-3.5 text-[#64748B] dark:text-[#8292AF]" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Achievements (if any) */}
        {project.achievements && project.achievements.length > 0 && (
          <div className="mt-6 rounded-2xl border border-[#059B78]/30 bg-[#059B78]/10 p-4 dark:border-[#00D9A0]/30 dark:bg-[#00D9A0]/10">
            <div className="mb-2.5 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#059B78] dark:text-[#00D9A0]">
              <Award className="h-4 w-4" /> Measured Achievements
            </div>
            <ul className="space-y-1.5">
              {project.achievements.map((ach) => (
                <li key={ach} className="flex items-start gap-2 text-sm text-[#101B35] dark:text-[#F5F7FF]">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#059B78] dark:bg-[#00D9A0]" />
                  <span>{ach}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Structured Feature Groups or Flat Highlights */}
        {project.featureGroups && project.featureGroups.length > 0 ? (
          <div className="mt-6 space-y-4">
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#64748B] dark:text-[#8292AF]">
              Key Features &amp; Contributions
            </h4>
            {project.featureGroups.map((group) => (
              <div key={group.title} className="glass-elevated rounded-2xl p-4">
                <h5 className="font-display text-sm font-semibold text-[#009FBD] dark:text-[#00E5FF]">{group.title}</h5>
                {group.description && (
                  <p className="mt-1 text-xs leading-relaxed text-[#64748B] dark:text-[#8292AF]">
                    {group.description}
                  </p>
                )}
                <ul className="mt-2.5 space-y-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[#475569] dark:text-[#B5C1DA] md:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#009FBD] dark:text-[#00E5FF]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-6">
            <h4 className="mb-3 font-mono text-xs uppercase tracking-wider text-[#64748B] dark:text-[#8292AF]">
              Key Engineering Deliverables
            </h4>
            <ul className="space-y-2.5">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#475569] dark:text-[#B5C1DA]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#009FBD] dark:text-[#00E5FF]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Stack */}
        <div className="mt-6 flex flex-wrap gap-2 border-t border-[#DCE5F2] pt-4 dark:border-[rgba(115,155,220,0.20)]">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-[#DCE5F2] bg-[#F8FAFF] px-2.5 py-1 font-mono text-[11px] text-[#475569] dark:border-[rgba(115,155,220,0.20)] dark:bg-[#080F25] dark:text-[#B5C1DA]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
