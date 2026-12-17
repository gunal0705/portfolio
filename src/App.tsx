import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Bot,
  Briefcase,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Terminal,
  User,
} from 'lucide-react';
import { GlobalAnimatedBackground } from './components/background/GlobalAnimatedBackground';
import { DigitalGlobe } from './components/background/DigitalGlobe';
import { Navbar } from './components/Navbar';
import { Tilt3DCard } from './components/Tilt3DCard';
import { AgenticCore3D } from './components/AgenticCore3D';
import { AISystemsLab } from './components/AISystemsLab';
import { SkillGlobe3D } from './components/SkillGlobe3D';
import { AIRagAssistant } from './components/AIRagAssistant';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import {
  ENGINEERING_EXPERTISE,
  EXPERIENCES,
  HERO_METRICS,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
  SKILLS,
  type ProjectItem,
  type SkillCategory,
} from './data/resumeData';

const METRIC_STYLES = {
  cyan: {
    text: 'text-[#009FBD] dark:text-[#00E5FF]',
    glow: 'rgba(0, 229, 255, 0.22)',
    badge: 'border-[#009FBD]/35 bg-[#009FBD]/10 dark:border-[#00E5FF]/35 dark:bg-[#00E5FF]/12',
    bar: 'from-[#009FBD] to-[#2878E7] dark:from-[#00E5FF] dark:to-[#168BFF]',
  },
  violet: {
    text: 'text-[#8050D8] dark:text-[#B66CFF]',
    glow: 'rgba(150, 60, 255, 0.24)',
    badge: 'border-[#8050D8]/35 bg-[#8050D8]/10 dark:border-[#963CFF]/40 dark:bg-[#963CFF]/14',
    bar: 'from-[#2878E7] to-[#8050D8] dark:from-[#168BFF] dark:to-[#963CFF]',
  },
  emerald: {
    text: 'text-[#059B78] dark:text-[#00D9A0]',
    glow: 'rgba(0, 217, 160, 0.22)',
    badge: 'border-[#059B78]/35 bg-[#059B78]/10 dark:border-[#00D9A0]/35 dark:bg-[#00D9A0]/12',
    bar: 'from-[#059B78] to-[#009FBD] dark:from-[#00D9A0] dark:to-[#00E5FF]',
  },
  amber: {
    text: 'text-[#D99412] dark:text-[#FFB52E]',
    glow: 'rgba(255, 181, 46, 0.22)',
    badge: 'border-[#D99412]/35 bg-[#D99412]/10 dark:border-[#FFB52E]/35 dark:bg-[#FFB52E]/12',
    bar: 'from-[#D99412] to-[#EA580C] dark:from-[#FFB52E] dark:to-[#FF7A18]',
  },
};

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('portfolio-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    }
    return 'dark';
  });

  const [aiOpen, setAiOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [aiInitialPrompt, setAiInitialPrompt] = useState<string | null>(null);
  const [heroPrompt, setHeroPrompt] = useState('');
  const [selectedSkillCat, setSelectedSkillCat] = useState<SkillCategory | 'All'>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
    }
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const openAIWithPrompt = (prompt?: string) => {
    setAiInitialPrompt(prompt ?? null);
    setAiOpen(true);
  };

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard fallback ignored silently
    }
  };

  const filteredSkills =
    selectedSkillCat === 'All' ? SKILLS : SKILLS.filter((s) => s.category === selectedSkillCat);

  return (
    <div className="relative min-h-screen overflow-x-clip">
      {/* UNIFIED GLOBAL ANIMATED BACKGROUND (ALL 7 SECTIONS) */}
      <GlobalAnimatedBackground theme={theme} />

      <Navbar
        onOpenAI={() => openAIWithPrompt()}
        onOpenResume={() => setResumeOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* HERO SECTION WITH HOMEPAGE-ONLY DIGITAL GLOBE */}
      <section id="hero" className="relative z-10 flex min-h-screen items-center pt-28 pb-16">
        <DigitalGlobe theme={theme} />

        <div className="container-xl relative z-10">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#DCE5F2] bg-white/90 px-4 py-1.5 backdrop-blur-md dark:border-[rgba(115,155,220,0.25)] dark:bg-[#0C1630]/80">
              <span className="relative h-2 w-2 rounded-full bg-[#059B78] text-[#059B78] dark:bg-[#00D9A0] dark:text-[#00D9A0] pulse-dot" />
              <span className="font-mono text-xs text-[#101B35] dark:text-[#F5F7FF]">{PROFILE.title}</span>
            </div>

            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#101B35] dark:text-[#F5F7FF] sm:text-6xl lg:text-7xl">
              {PROFILE.heroGreeting}
              <span className="mt-2 block text-gradient-ai text-2xl leading-[1.18] sm:text-4xl lg:text-[2.65rem]">
                {PROFILE.heroLead}
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#475569] dark:text-[#B5C1DA] sm:text-base">
              {PROFILE.heroBio}
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#64748B] dark:text-[#8292AF] sm:text-base">
              {PROFILE.heroClosing}
            </p>

            {/* Inline AI Prompt Launcher */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (heroPrompt.trim()) {
                  openAIWithPrompt(heroPrompt);
                  setHeroPrompt('');
                } else {
                  openAIWithPrompt();
                }
              }}
              className="glass-panel mt-7 flex max-w-xl items-center gap-2 rounded-2xl p-2"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#009FBD]/12 text-[#009FBD] dark:bg-[#00E5FF]/15 dark:text-[#00E5FF]">
                <Terminal className="h-4 w-4" />
              </div>
              <input
                type="text"
                value={heroPrompt}
                onChange={(e) => setHeroPrompt(e.target.value)}
                placeholder="Ask Gunal's RAG Copilot (e.g. 'How does NL2SQL validate SQL?')..."
                className="w-full bg-transparent px-1 text-xs text-[#101B35] placeholder-[#64748B] outline-none dark:text-[#F5F7FF] dark:placeholder-[#8292AF] sm:text-sm"
              />
              <button
                type="submit"
                className="btn-primary-gradient inline-flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Ask AI
              </button>
            </form>

            {/* Primary CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="btn-primary-gradient inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
              >
                Explore My Projects
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[#DCE5F2] bg-white/90 px-5 py-2.5 text-sm font-semibold text-[#101B35] transition-all hover:border-[#2878E7]/50 hover:bg-[#F8FAFF] dark:border-[rgba(115,155,220,0.25)] dark:bg-[#0C1630]/85 dark:text-[#F5F7FF] dark:hover:border-[#00E5FF]/50 dark:hover:bg-[#111D39]"
              >
                Contact Me
              </a>
              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="inline-flex items-center gap-2 rounded-xl border border-[#8050D8]/40 bg-[#8050D8]/10 px-5 py-2.5 text-sm font-semibold text-[#8050D8] transition-all hover:bg-[#8050D8]/18 dark:border-[#963CFF]/45 dark:bg-[#963CFF]/15 dark:text-[#B66CFF] dark:hover:bg-[#963CFF]/25 cursor-pointer"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </button>
              <span className="inline-flex items-center gap-1.5 px-2 text-xs font-mono text-[#64748B] dark:text-[#8292AF]">
                <MapPin className="h-3.5 w-3.5 text-[#009FBD] dark:text-[#00E5FF]" />
                {PROFILE.location}
              </span>
            </div>
          </div>

          {/* Impact / Metrics Cards (Distinct Accent Colors: Purple, Emerald, Cyan, Gold) */}
          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HERO_METRICS.map((metric) => {
              const st = METRIC_STYLES[metric.accent];
              return (
                <Tilt3DCard key={metric.id} glowColor={st.glow} className="glass-panel-hover p-5">
                  <div className="flex h-full flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase ${st.badge} ${st.text}`}
                      >
                        Verified Impact
                      </span>
                    </div>
                    <div className={`mt-4 font-display text-2xl font-bold tracking-tight ${st.text}`}>
                      {metric.value}
                    </div>
                    <div className="mt-1 text-sm font-semibold text-[#101B35] dark:text-[#F5F7FF]">{metric.label}</div>
                    <div className="mt-1 text-xs text-[#64748B] dark:text-[#8292AF]">{metric.sublabel}</div>
                    <div className={`mt-3 h-0.5 w-12 rounded-full bg-gradient-to-r ${st.bar} opacity-80`} />
                  </div>
                </Tilt3DCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* ABOUT ME, ENGINEERING EXPERTISE & POLYGLOT AI ORCHESTRATOR */}
      <section id="about" className="section-pad relative z-10">
        <div className="container-xl relative">
            <div className="mb-10">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#009FBD]/35 bg-[#009FBD]/10 px-3 py-1 text-xs font-mono text-[#009FBD] dark:border-[#00E5FF]/35 dark:bg-[#00E5FF]/10 dark:text-[#00E5FF]">
                <User className="h-3.5 w-3.5" />
                ABOUT ME &amp; ENGINEERING EXPERTISE
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#101B35] dark:text-[#F5F7FF] md:text-4xl">
                Enterprise Full-Stack &amp; <span className="text-gradient-ai">Applied AI</span> Engineering
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* About Me Narrative */}
              <div className="lg:col-span-5">
                <Tilt3DCard glowColor="rgba(0, 229, 255, 0.16)" className="glass-panel-hover h-full p-6 md:p-7">
                  <h3 className="font-display text-xl font-bold text-[#009FBD] dark:text-[#00E5FF]">About Me</h3>
                  <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#475569] dark:text-[#B5C1DA]">
                    {PROFILE.aboutParagraphs.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </div>
                  <div className="mt-6 rounded-2xl border border-[#8050D8]/30 bg-[#8050D8]/8 p-4 dark:border-[#963CFF]/35 dark:bg-[#111D39]/90">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#8050D8] dark:text-[#B66CFF]">
                      Development Philosophy
                    </div>
                    <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#101B35] dark:text-[#F5F7FF]">
                      &ldquo;{PROFILE.philosophy}&rdquo;
                    </p>
                  </div>
                </Tilt3DCard>
              </div>

              {/* 6 Engineering Expertise Pillars */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                {ENGINEERING_EXPERTISE.map((item) => {
                  const st = METRIC_STYLES[item.accent];
                  return (
                    <Tilt3DCard key={item.id} glowColor={st.glow} className="glass-panel-hover p-5">
                      <div className="flex h-full flex-col justify-between">
                        <div>
                          <h3 className={`font-display text-base font-bold ${st.text}`}>{item.title}</h3>
                          <p className="mt-2 text-xs leading-relaxed text-[#475569] dark:text-[#B5C1DA] sm:text-[13px]">
                            {item.description}
                          </p>
                        </div>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-[#DCE5F2] bg-[#F8FAFF] px-2 py-0.5 font-mono text-[10px] text-[#475569] dark:border-[rgba(115,155,220,0.20)] dark:bg-[#080F25] dark:text-[#B5C1DA]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </Tilt3DCard>
                  );
                })}
              </div>
            </div>

            {/* SECTION 1: INTERACTIVE POLYGLOT AI ORCHESTRATOR */}
            <div className="mt-10">
              <AgenticCore3D theme={theme} />
            </div>
          </div>
        </section>

      {/* SECTION 2: PRODUCTION RAG & LANGGRAPH SYSTEMS IN 3D */}
      <div className="relative z-10">
        <AISystemsLab theme={theme} />
      </div>

        {/* EXPERIENCE & EDUCATION SECTION */}
        <section id="experience" className="section-pad relative z-10">
          <div className="container-xl">
            <div className="mb-10">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#8050D8]/35 bg-[#8050D8]/10 px-3 py-1 text-xs font-mono text-[#8050D8] dark:border-[#963CFF]/35 dark:bg-[#963CFF]/12 dark:text-[#B66CFF]">
                <Briefcase className="h-3.5 w-3.5" />
                PROFESSIONAL EXPERIENCE
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#101B35] dark:text-[#F5F7FF] md:text-4xl">
                Experience &amp; <span className="text-gradient-cyan">Enterprise Delivery</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {EXPERIENCES.map((exp) => (
                <Tilt3DCard
                  key={exp.id}
                  glowColor={exp.current ? 'rgba(0, 229, 255, 0.18)' : 'rgba(150, 60, 255, 0.18)'}
                  className="glass-panel-hover p-6 md:p-7"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-gradient-ai font-display text-xl font-bold">{exp.role}</h3>
                        {exp.current && (
                          <span className="rounded-full border border-[#059B78]/40 bg-[#059B78]/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#059B78] dark:border-[#00D9A0]/45 dark:bg-[#00D9A0]/15 dark:text-[#00D9A0]">
                            Present
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-sm font-medium text-[#2878E7] dark:text-[#00E5FF]">
                        {exp.company} · <span className="text-[#64748B] dark:text-[#8292AF]">{exp.location}</span>
                      </p>
                    </div>
                    <span className="rounded-lg border border-[#2878E7]/30 bg-[#2878E7]/10 px-3 py-1 font-mono text-xs text-[#2878E7] dark:border-[#00E5FF]/30 dark:bg-[#111D39] dark:text-[#00E5FF]">
                      {exp.period}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#475569] dark:text-[#B5C1DA]">{exp.summary}</p>

                  <ul className="mt-5 space-y-2.5">
                    {exp.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[#475569] dark:text-[#B5C1DA] md:text-sm"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#009FBD] dark:bg-[#00E5FF]" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[#DCE5F2] pt-4 dark:border-[rgba(115,155,220,0.20)]">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#DCE5F2] bg-[#F8FAFF] px-2.5 py-1 font-mono text-[11px] text-[#475569] dark:border-[rgba(115,155,220,0.20)] dark:bg-[#080F25] dark:text-[#B5C1DA]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </Tilt3DCard>
              ))}
            </div>

            {/* Education Strip */}
            <div className="mt-6">
              <Tilt3DCard glowColor="rgba(0, 217, 160, 0.16)" className="glass-panel-hover p-5 md:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#059B78]/35 bg-[#059B78]/12 text-[#059B78] dark:border-[#00D9A0]/35 dark:bg-[#00D9A0]/12 dark:text-[#00D9A0]">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#101B35] dark:text-[#F5F7FF]">
                        {PROFILE.education.degree}
                      </h3>
                      <p className="text-sm text-[#475569] dark:text-[#B5C1DA]">
                        {PROFILE.education.institution} · {PROFILE.education.university}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="rounded-xl border border-[#DCE5F2] bg-[#F8FAFF] px-3 py-1.5 font-mono text-xs text-[#475569] dark:border-[rgba(115,155,220,0.20)] dark:bg-[#080F25] dark:text-[#B5C1DA]">
                      {PROFILE.education.period}
                    </span>
                    <span className="rounded-xl border border-[#059B78]/35 bg-[#059B78]/12 px-3 py-1.5 font-mono text-xs font-semibold text-[#059B78] dark:border-[#00D9A0]/35 dark:bg-[#00D9A0]/12 dark:text-[#00D9A0]">
                      CGPA: {PROFILE.education.cgpa}
                    </span>
                  </div>
                </div>
              </Tilt3DCard>
            </div>
          </div>
        </section>

        {/* FEATURED PROJECTS BENTO SHOWCASE */}
        <section id="projects" className="section-pad relative z-10">
          <div className="container-xl">
            <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#059B78]/35 bg-[#059B78]/10 px-3 py-1 text-xs font-mono text-[#059B78] dark:border-[#00D9A0]/35 dark:bg-[#00D9A0]/10 dark:text-[#00D9A0]">
                  <Layers className="h-3.5 w-3.5" />
                  FEATURED PROJECTS
                </div>
                <h2 className="font-display text-3xl font-bold tracking-tight text-[#101B35] dark:text-[#F5F7FF] md:text-4xl">
                  Enterprise <span className="text-gradient-ai">Microservices &amp; AI</span> Platforms
                </h2>
              </div>
              <p className="text-xs font-mono text-[#64748B] dark:text-[#8292AF]">
                Click any project card to inspect full architecture &amp; modules
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {PROJECTS.map((project) => {
                const glow =
                  project.accent === 'cyan'
                    ? 'rgba(0, 229, 255, 0.2)'
                    : project.accent === 'violet'
                      ? 'rgba(150, 60, 255, 0.22)'
                      : 'rgba(0, 217, 160, 0.2)';

                return (
                  <div
                    key={project.id}
                    onClick={() => setActiveProject(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') setActiveProject(project);
                    }}
                    className="cursor-pointer outline-none"
                  >
                    <Tilt3DCard glowColor={glow} className="glass-panel-hover p-6 md:p-7">
                      <div className="flex h-full flex-col justify-between">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="rounded-full border border-[#2878E7]/35 bg-[#2878E7]/10 px-3 py-0.5 font-mono text-[11px] text-[#2878E7] dark:border-[#00E5FF]/35 dark:bg-[#00E5FF]/10 dark:text-[#00E5FF]">
                              {project.category}
                            </span>
                            <span className="rounded-full border border-[#059B78]/35 bg-[#059B78]/10 px-3 py-0.5 font-mono text-[11px] text-[#059B78] dark:border-[#00D9A0]/35 dark:bg-[#00D9A0]/10 dark:text-[#00D9A0]">
                              {project.impactMetric}
                            </span>
                          </div>

                          <h3 className="text-gradient-ai mt-4 font-display text-xl font-bold">{project.title}</h3>
                          <p className="mt-1 font-mono text-xs text-[#64748B] dark:text-[#8292AF]">
                            {project.role} · {project.company}
                          </p>
                          <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-[#B5C1DA]">
                            {project.description}
                          </p>

                          {/* Mini Architecture Chips */}
                          <div className="mt-4 flex flex-wrap items-center gap-1.5">
                            {project.architectureNodes.map((node) => (
                              <span
                                key={node}
                                className="rounded-md border border-[#8050D8]/25 bg-[#8050D8]/10 px-2 py-0.5 font-mono text-[10px] text-[#8050D8] dark:border-[#963CFF]/30 dark:bg-[#963CFF]/15 dark:text-[#B66CFF]"
                              >
                                {node}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="mt-6 flex items-center justify-between border-t border-[#DCE5F2] pt-4 dark:border-[rgba(115,155,220,0.20)]">
                          <div className="flex flex-wrap gap-1.5">
                            {project.stack.slice(0, 4).map((t) => (
                              <span key={t} className="font-mono text-[11px] text-[#64748B] dark:text-[#8292AF]">
                                #{t}
                              </span>
                            ))}
                          </div>
                          <span className="inline-flex items-center gap-1 rounded-lg border border-[#2878E7]/30 bg-[#2878E7]/10 px-2.5 py-1 text-xs font-semibold text-[#2878E7] dark:border-[#00E5FF]/35 dark:bg-[#00E5FF]/12 dark:text-[#00E5FF]">
                            Inspect <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </div>
                    </Tilt3DCard>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* TECHNICAL SKILLS SECTION (3D Constellation geometry & interaction preserved) */}
        <section id="skills" className="section-pad relative z-10">
          <div className="container-xl">
            <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#009FBD]/35 bg-[#009FBD]/10 px-3 py-1 text-xs font-mono text-[#009FBD] dark:border-[#00E5FF]/35 dark:bg-[#00E5FF]/10 dark:text-[#00E5FF]">
                  <Sparkles className="h-3.5 w-3.5" />
                  TECHNICAL SKILLS
                </div>
                <h2 className="font-display text-3xl font-bold tracking-tight text-[#101B35] dark:text-[#F5F7FF] md:text-4xl">
                  Full-Stack &amp; <span className="text-gradient-cyan">Applied AI</span> Matrix
                </h2>
              </div>

              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedSkillCat('All')}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    selectedSkillCat === 'All'
                      ? 'btn-primary-gradient border-transparent'
                      : 'border-[#DCE5F2] bg-[#F8FAFF] text-[#475569] hover:border-[#2878E7]/45 dark:border-[rgba(115,155,220,0.20)] dark:bg-[#0C1630] dark:text-[#B5C1DA]'
                  }`}
                >
                  All ({SKILLS.length})
                </button>
                {SKILL_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedSkillCat(cat)}
                    className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      selectedSkillCat === cat
                        ? 'btn-primary-gradient border-transparent'
                        : 'border-[#DCE5F2] bg-[#F8FAFF] text-[#475569] hover:border-[#2878E7]/45 dark:border-[rgba(115,155,220,0.20)] dark:bg-[#0C1630] dark:text-[#B5C1DA]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <SkillGlobe3D selectedCategory={selectedSkillCat} theme={theme} />
              </div>

              <div className="glass-panel rounded-3xl p-6 lg:col-span-6">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-display text-lg font-semibold text-[#101B35] dark:text-[#F5F7FF]">
                    {selectedSkillCat === 'All' ? 'Complete Technical Stack' : selectedSkillCat}
                  </h3>
                  <span className="font-mono text-xs text-[#009FBD] dark:text-[#00E5FF]">
                    {filteredSkills.length} technologies
                  </span>
                </div>

                <div className="grid max-h-[340px] grid-cols-1 gap-3 overflow-y-auto pr-1 sm:grid-cols-2">
                  {filteredSkills.map((skill) => (
                    <div
                      key={skill.name}
                      className="rounded-xl border border-[#DCE5F2] bg-[#F8FAFF] px-3.5 py-2.5 dark:border-[rgba(115,155,220,0.20)] dark:bg-[#080F25]/90"
                      title={skill.note}
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#101B35] dark:text-[#F5F7FF]">{skill.name}</span>
                        <span className="font-mono text-[11px] text-[#009FBD] dark:text-[#00E5FF]">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#DCE5F2] dark:bg-[rgba(115,155,220,0.16)]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#009FBD] via-[#2878E7] to-[#8050D8] dark:from-[#00E5FF] dark:via-[#168BFF] dark:to-[#963CFF]"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                      {skill.note && (
                        <p className="mt-1.5 text-[10px] leading-snug text-[#D99412] dark:text-[#FFB52E]">
                          {skill.note}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="section-pad relative z-10 pb-24">
          <div className="container-xl">
            <Tilt3DCard glowColor="rgba(0, 229, 255, 0.22)" className="p-8 md:p-12">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#009FBD]/35 bg-[#009FBD]/10 px-3 py-1 text-xs font-mono text-[#009FBD] dark:border-[#00E5FF]/35 dark:bg-[#00E5FF]/10 dark:text-[#00E5FF]">
                    {PROFILE.contactHeadline.toUpperCase()}
                  </div>
                  <h2 className="font-display text-3xl font-bold text-[#101B35] dark:text-[#F5F7FF] md:text-4xl">
                    Open to <span className="text-gradient-ai">Java Full Stack &amp; Applied AI</span> Roles
                  </h2>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#475569] dark:text-[#B5C1DA]">
                    {PROFILE.contactLead}
                  </p>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#64748B] dark:text-[#8292AF]">
                    {PROFILE.contactSubtext}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="btn-primary-gradient inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
                    >
                      <Mail className="h-4 w-4" />
                      Email Gunal
                    </a>
                    <button
                      type="button"
                      onClick={() => setResumeOpen(true)}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#8050D8]/40 bg-[#8050D8]/12 px-5 py-2.5 text-sm font-semibold text-[#8050D8] hover:bg-[#8050D8]/20 dark:border-[#963CFF]/45 dark:bg-[#963CFF]/15 dark:text-[#B66CFF] dark:hover:bg-[#963CFF]/25 cursor-pointer"
                    >
                      <FileText className="h-4 w-4" />
                      View / Download Resume
                    </button>
                    <button
                      type="button"
                      onClick={() => openAIWithPrompt('Give me a quick recruiter summary of Gunal G.')}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#009FBD]/40 bg-[#009FBD]/10 px-5 py-2.5 text-sm font-semibold text-[#009FBD] hover:bg-[#009FBD]/20 dark:border-[#00E5FF]/40 dark:bg-[#00E5FF]/12 dark:text-[#00E5FF] dark:hover:bg-[#00E5FF]/20 cursor-pointer"
                    >
                      <Bot className="h-4 w-4" />
                      Run AI Recruiter Brief
                    </button>
                  </div>
                </div>

                <div className="space-y-3 lg:col-span-5">
                  <div className="flex items-center justify-between rounded-2xl border border-[#DCE5F2] bg-[#F8FAFF] px-4 py-3.5 dark:border-[rgba(115,155,220,0.20)] dark:bg-[#080F25]/90">
                    <div className="flex items-center gap-3">
                      <Mail className="h-4 w-4 text-[#009FBD] dark:text-[#00E5FF]" />
                      <div>
                        <div className="font-mono text-[10px] uppercase text-[#64748B] dark:text-[#8292AF]">Email</div>
                        <div className="text-sm font-medium text-[#101B35] dark:text-[#F5F7FF]">{PROFILE.email}</div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(PROFILE.email, 'email')}
                      className="rounded-lg border border-[#DCE5F2] p-2 text-[#475569] hover:bg-[#EDF2FA] dark:border-[rgba(115,155,220,0.20)] dark:text-[#B5C1DA] dark:hover:bg-[#111D39] cursor-pointer"
                      aria-label="Copy email"
                    >
                      {copiedField === 'email' ? (
                        <Check className="h-4 w-4 text-[#059B78] dark:text-[#00D9A0]" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-between rounded-2xl border border-[#DCE5F2] bg-[#F8FAFF] px-4 py-3.5 dark:border-[rgba(115,155,220,0.20)] dark:bg-[#080F25]/90">
                    <div className="flex items-center gap-3">
                      <Phone className="h-4 w-4 text-[#8050D8] dark:text-[#B66CFF]" />
                      <div>
                        <div className="font-mono text-[10px] uppercase text-[#64748B] dark:text-[#8292AF]">Phone</div>
                        <div className="text-sm font-medium text-[#101B35] dark:text-[#F5F7FF]">{PROFILE.phone}</div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(PROFILE.phone, 'phone')}
                      className="rounded-lg border border-[#DCE5F2] p-2 text-[#475569] hover:bg-[#EDF2FA] dark:border-[rgba(115,155,220,0.20)] dark:text-[#B5C1DA] dark:hover:bg-[#111D39] cursor-pointer"
                      aria-label="Copy phone"
                    >
                      {copiedField === 'phone' ? (
                        <Check className="h-4 w-4 text-[#059B78] dark:text-[#00D9A0]" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-[#DCE5F2] bg-[#F8FAFF] px-4 py-3.5 transition-colors hover:border-[#2878E7]/50 dark:border-[rgba(115,155,220,0.20)] dark:bg-[#080F25]/90 dark:hover:border-[#00E5FF]/50"
                  >
                    <div className="flex items-center gap-3">
                      <ExternalLink className="h-4 w-4 text-[#2878E7] dark:text-[#168BFF]" />
                      <div>
                        <div className="font-mono text-[10px] uppercase text-[#64748B] dark:text-[#8292AF]">
                          LinkedIn
                        </div>
                        <div className="text-sm font-medium text-[#101B35] dark:text-[#F5F7FF]">
                          {PROFILE.linkedinLabel}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#2878E7] dark:text-[#00E5FF]" />
                  </a>

                  <div className="flex items-center justify-between rounded-2xl border border-[#DCE5F2] bg-[#F8FAFF] px-4 py-3.5 dark:border-[rgba(115,155,220,0.20)] dark:bg-[#080F25]/90">
                    <div className="flex items-center gap-3">
                      <MapPin className="h-4 w-4 text-[#059B78] dark:text-[#00D9A0]" />
                      <div>
                        <div className="font-mono text-[10px] uppercase text-[#64748B] dark:text-[#8292AF]">
                          Location
                        </div>
                        <div className="text-sm font-medium text-[#101B35] dark:text-[#F5F7FF]">{PROFILE.location}</div>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-[#059B78] dark:text-[#00D9A0]">IST (UTC+5:30)</span>
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </div>
        </section>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-[#DCE5F2] py-6 text-center font-mono text-xs text-[#64748B] dark:border-[rgba(115,155,220,0.20)] dark:text-[#8292AF]">
        {PROFILE.displayName} · {PROFILE.title}
      </footer>

      {/* FLOATING AI COPILOT BUTTON */}
      <button
        type="button"
        onClick={() => openAIWithPrompt()}
        className="glass-panel fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border-[#009FBD]/45 px-4 py-3 text-xs font-semibold text-[#009FBD] shadow-2xl transition-transform hover:scale-105 dark:border-[#00E5FF]/50 dark:text-[#00E5FF] cursor-pointer"
      >
        <span className="relative h-2 w-2 rounded-full bg-[#009FBD] text-[#009FBD] dark:bg-[#00E5FF] dark:text-[#00E5FF] pulse-dot" />
        <Bot className="h-4 w-4 text-[#009FBD] dark:text-[#00E5FF]" />
        <span>Ask Gunal AI</span>
      </button>

      {/* AI RAG COPILOT DRAWER */}
      <AIRagAssistant open={aiOpen} onClose={() => setAiOpen(false)} initialPrompt={aiInitialPrompt} />

      {/* PROJECT ARCHITECTURE MODAL */}
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />

      {/* INTERACTIVE & PRINTABLE RESUME MODAL */}
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
