import { useState } from 'react';
import { Check, Copy, Download, ExternalLink, FileText, Mail, MapPin, Phone, Printer, X } from 'lucide-react';
import {
  buildPlainTextResume,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  RESUME_SKILL_GROUPS,
} from '../data/resumeData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const handlePrintPdf = () => {
    window.print();
  };

  const handleDownloadTxt = () => {
    const content = buildPlainTextResume();
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Gunal_G_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(buildPlainTextResume());
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#101B35]/55 p-3 backdrop-blur-md sm:p-6 dark:bg-[#05091B]/82"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="glass-panel flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[#8050D8]/35 shadow-2xl dark:border-[#963CFF]/35"
      >
        {/* Modal Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DCE5F2] bg-[#F8FAFF]/95 px-5 py-3.5 dark:border-[rgba(115,155,220,0.20)] dark:bg-[#080F25]/92">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#8050D8]/35 bg-[#8050D8]/12 text-[#8050D8] dark:border-[#963CFF]/40 dark:bg-[#963CFF]/15 dark:text-[#B66CFF]">
              <FileText className="h-4 w-4" />
            </div>
            <div>
              <h3 className="font-display text-sm font-bold text-[#101B35] dark:text-[#F5F7FF]">Gunal G — Resume</h3>
              <p className="font-mono text-[11px] text-[#64748B] dark:text-[#8292AF]">{PROFILE.title}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyText}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE5F2] bg-white px-3 py-1.5 text-xs font-medium text-[#475569] hover:bg-[#EDF2FA] dark:border-[rgba(115,155,220,0.20)] dark:bg-[#111D39] dark:text-[#B5C1DA] dark:hover:text-[#F5F7FF] cursor-pointer"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-[#059B78] dark:text-[#00D9A0]" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Text'}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadTxt}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#009FBD]/40 bg-[#009FBD]/12 px-3 py-1.5 text-xs font-semibold text-[#009FBD] hover:bg-[#009FBD]/20 dark:border-[#00E5FF]/40 dark:bg-[#00E5FF]/15 dark:text-[#00E5FF] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download .txt</span>
            </button>

            <button
              type="button"
              onClick={handlePrintPdf}
              className="btn-primary-gradient inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Save / Print PDF</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#DCE5F2] p-1.5 text-[#64748B] hover:bg-[#EDF2FA] hover:text-[#101B35] dark:border-[rgba(115,155,220,0.20)] dark:text-[#8292AF] dark:hover:bg-[#111D39] dark:hover:text-[#F5F7FF] cursor-pointer"
              aria-label="Close resume"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable ATS Paper Sheet */}
        <div className="flex-1 overflow-y-auto bg-[#EDF2FA]/85 p-4 sm:p-6 dark:bg-[#05091B]/80">
          <article
            id="printable-resume"
            className="mx-auto max-w-3xl rounded-2xl bg-white p-6 text-slate-900 shadow-2xl sm:p-10"
          >
            {/* Resume Header */}
            <header className="border-b-2 border-slate-900 pb-4">
              <h1 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                {PROFILE.displayName}
              </h1>
              <p className="mt-1 text-sm font-semibold text-slate-700 sm:text-base">{PROFILE.title}</p>

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-700">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-slate-500" />
                  {PROFILE.shortLocation}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Phone className="h-3.5 w-3.5 text-slate-500" />
                  {PROFILE.phone}
                </span>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1 text-slate-800 hover:underline"
                >
                  <Mail className="h-3.5 w-3.5 text-slate-500" />
                  {PROFILE.email}
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-blue-700 hover:underline"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
              </div>
            </header>

            {/* Professional Summary */}
            <section className="mt-5">
              <h2 className="border-b border-slate-300 pb-1 font-display text-xs font-bold uppercase tracking-wider text-slate-900">
                Professional Summary
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-800 sm:text-[13px]">{PROFILE.resumeSummary}</p>
            </section>

            {/* Technical Skills */}
            <section className="mt-5">
              <h2 className="border-b border-slate-300 pb-1 font-display text-xs font-bold uppercase tracking-wider text-slate-900">
                Technical Skills
              </h2>
              <div className="mt-2 space-y-1 text-xs leading-relaxed text-slate-800 sm:text-[13px]">
                {RESUME_SKILL_GROUPS.map((group) => (
                  <div key={group.label}>
                    <span className="font-semibold text-slate-950">{group.label}:</span> {group.items}
                  </div>
                ))}
              </div>
            </section>

            {/* Professional Experience */}
            <section className="mt-5">
              <h2 className="border-b border-slate-300 pb-1 font-display text-xs font-bold uppercase tracking-wider text-slate-900">
                Professional Experience
              </h2>
              <div className="mt-2.5 space-y-4">
                {EXPERIENCES.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <span className="text-sm font-bold text-slate-950">{exp.company.toUpperCase()}</span>
                        <span className="mx-1.5 text-slate-400">|</span>
                        <span className="text-xs font-semibold text-slate-800">{exp.role}</span>
                      </div>
                      <span className="text-xs font-medium text-slate-600">
                        {exp.location} · {exp.period}
                      </span>
                    </div>
                    <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs leading-relaxed text-slate-800 sm:text-[13px]">
                      {exp.highlights.map((hl) => (
                        <li key={hl}>{hl}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Projects */}
            <section className="mt-5">
              <h2 className="border-b border-slate-300 pb-1 font-display text-xs font-bold uppercase tracking-wider text-slate-900">
                Projects
              </h2>
              <div className="mt-2.5 space-y-4">
                {PROJECTS.map((project, index) => (
                  <div key={project.id}>
                    <h3 className="text-xs font-bold text-slate-950 sm:text-[13px]">
                      {index + 1}. {project.title.toUpperCase()}
                    </h3>
                    <p className="mt-0.5 text-[11px] font-medium text-slate-600">
                      <span className="font-semibold text-slate-800">Technologies:</span> {project.stack.join(', ')}
                    </p>
                    <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs leading-relaxed text-slate-800 sm:text-[13px]">
                      {project.highlights.map((hl) => (
                        <li key={hl}>{hl}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Education */}
            <section className="mt-5">
              <h2 className="border-b border-slate-300 pb-1 font-display text-xs font-bold uppercase tracking-wider text-slate-900">
                Education
              </h2>
              <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2 text-xs text-slate-800 sm:text-[13px]">
                <div>
                  <div className="font-bold text-slate-950">{PROFILE.education.institution}</div>
                  <div>
                    {PROFILE.education.degree} · {PROFILE.education.university}
                  </div>
                </div>
                <div className="text-right font-medium text-slate-700">
                  <div>{PROFILE.education.period}</div>
                  <div>CGPA: {PROFILE.education.cgpa}</div>
                </div>
              </div>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
}
