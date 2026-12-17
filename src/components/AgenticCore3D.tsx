import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, GitBranch, Play, RotateCcw, ShieldCheck, Table2 } from 'lucide-react';
import { POLYGLOT_NODES, type PolyglotNodeData } from '../data/polyglotData';
import { use3DSceneState } from '../hooks/use3DSceneState';
import { PolyglotMeshStage } from './PolyglotMeshStage';

import iconGatewayUrl from '../assets/polyglot/icon-gateway.svg';
import iconErpUrl from '../assets/polyglot/icon-erp.svg';
import iconFastapiUrl from '../assets/polyglot/icon-fastapi.svg';
import iconLanggraphUrl from '../assets/polyglot/icon-langgraph.svg';
import iconQdrantUrl from '../assets/polyglot/icon-qdrant.svg';
import iconSqlglotUrl from '../assets/polyglot/icon-sqlglot.svg';

interface FlowScenario {
  id: string;
  label: string;
  steps: string[];
  summary: string;
}

const FLOW_SCENARIOS: FlowScenario[] = [
  {
    id: 'nl2sql-flow',
    label: 'NL2SQL Cross-Service Flow',
    steps: ['gateway', 'fastapi', 'qdrant', 'langgraph', 'sqlglot', 'erp'],
    summary:
      'Demonstration: Spring Cloud Gateway authenticates tenant JWT → FastAPI receives natural query → Qdrant retrieves schemas → LangGraph plans multi-service query → SQLGlot validates SELECT/JOIN AST → Java ERP executes against isolated tenant DB.',
  },
  {
    id: 'tutor-flow',
    label: 'Tutor AI RAG Flow',
    steps: ['gateway', 'fastapi', 'qdrant', 'langgraph'],
    summary:
      'Demonstration: Spring Cloud Gateway routes authenticated LMS request → FastAPI processes syllabus docs → Qdrant retrieves tenant-isolated chunks → LangGraph/LangChain streams study guides, practice exams, and spoken audio.',
  },
  {
    id: 'saas-flow',
    label: 'Tenant Lifecycle Sync',
    steps: ['gateway', 'erp', 'fastapi', 'qdrant'],
    summary:
      'Demonstration: Tenant onboarding authenticates via Gateway → Java SaaS provisions isolated MySQL database with Flyway (~10s) → FastAPI initializes dedicated Qdrant vector collection for tenant AI isolation.',
  },
];

const SERVICE_SVG_ICONS: Record<string, string> = {
  gateway: iconGatewayUrl,
  erp: iconErpUrl,
  fastapi: iconFastapiUrl,
  langgraph: iconLanggraphUrl,
  qdrant: iconQdrantUrl,
  sqlglot: iconSqlglotUrl,
};

const BULLET_ICONS = [ShieldCheck, Table2, GitBranch];

interface AgenticCore3DProps {
  theme: 'dark' | 'light';
}

export function AgenticCore3D({ theme }: AgenticCore3DProps) {
  const { containerRef, reducedMotion } = use3DSceneState();
  const [selectedId, setSelectedId] = useState<string>('sqlglot');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [scenarioIdx, setScenarioIdx] = useState<number>(0);
  const [activeStepIndex, setActiveStepIndex] = useState<number | null>(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const isDark = theme === 'dark';
  const scenario = FLOW_SCENARIOS[scenarioIdx];
  const focusId = hoveredId ?? selectedId;
  const selectedNode = POLYGLOT_NODES.find((n) => n.id === selectedId) ?? POLYGLOT_NODES[0];
  const selectedIconUrl = SERVICE_SVG_ICONS[selectedNode.id] ?? iconSqlglotUrl;
  const selectedAccent = isDark ? selectedNode.accentDark : selectedNode.accentLight;
  const currentStepId = activeStepIndex !== null ? scenario.steps[activeStepIndex] : null;

  const javaNodes = POLYGLOT_NODES.filter((n) => n.layer === 'Java Enterprise Layer');
  const pythonNodes = POLYGLOT_NODES.filter((n) => n.layer === 'Python Applied AI Layer');

  const activeLayer: 'java' | 'python' | 'both' =
    javaNodes.some((n) => n.id === focusId)
      ? 'java'
      : pythonNodes.some((n) => n.id === focusId)
        ? 'python'
        : 'both';

  const runSimulation = (idx: number) => {
    clearTimers();
    setScenarioIdx(idx);
    const steps = FLOW_SCENARIOS[idx].steps;
    setIsSimulating(true);
    setActiveStepIndex(0);
    setSelectedId(steps[0]);

    steps.forEach((nodeId, stepIdx) => {
      const tid = window.setTimeout(() => {
        setActiveStepIndex(stepIdx);
        setSelectedId(nodeId);
        if (stepIdx === steps.length - 1) {
          const endTid = window.setTimeout(() => {
            setIsSimulating(false);
            setActiveStepIndex(null);
          }, 1100);
          timersRef.current.push(endTid);
        }
      }, stepIdx * 650);
      timersRef.current.push(tid);
    });
  };

  const handleReset = () => {
    clearTimers();
    setIsSimulating(false);
    setActiveStepIndex(null);
    setHoveredId(null);
    setSelectedId('sqlglot');
  };

  const renderJavaCard = (node: PolyglotNodeData) => {
    const iconUrl = SERVICE_SVG_ICONS[node.id] ?? iconGatewayUrl;
    const accent = isDark ? node.accentDark : node.accentLight;
    const isSelected = selectedId === node.id;
    const isHovered = hoveredId === node.id;
    const isCurrent = currentStepId === node.id;
    const highlighted = isSelected || isHovered || isCurrent;

    return (
      <motion.button
        key={node.id}
        type="button"
        onClick={() => setSelectedId(node.id)}
        onMouseEnter={() => setHoveredId(node.id)}
        onMouseLeave={() => setHoveredId(null)}
        whileHover={reducedMotion ? undefined : { y: -2 }}
        style={{
          borderColor: highlighted ? accent : undefined,
          boxShadow: highlighted
            ? isDark
              ? `0 12px 32px -8px rgba(0,0,0,0.45), 0 0 26px -6px ${accent}77, inset 0 1px 0 rgba(255,255,255,0.22)`
              : `0 14px 30px -8px ${accent}42, inset 0 1px 0 #FFFFFF`
            : undefined,
        }}
        className={`glass-service-card relative flex h-full w-full items-center justify-between gap-3 rounded-2xl p-4 text-left cursor-pointer ${
          highlighted ? 'brightness-110' : ''
        }`}
      >
        <div className="flex min-w-0 items-center gap-3.5">
          <div
            style={{
              borderColor: `${accent}77`,
              backgroundColor: `${accent}22`,
              boxShadow: isDark ? `0 0 18px -3px ${accent}66, inset 0 1px 0 rgba(255,255,255,0.18)` : undefined,
            }}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border p-2"
          >
            <img src={iconUrl} alt="" aria-hidden="true" className="h-full w-full object-contain" />
          </div>
          <div className="min-w-0">
            <div className="font-display text-sm font-bold leading-snug text-[#101B35] dark:text-[#F8FAFF]">
              {node.title}
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5EA]">{node.role}</p>
          </div>
        </div>

        <span className="shrink-0 self-start rounded-full border border-[#059B78]/40 bg-[#059B78]/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#059B78] dark:border-[#00E5FF]/45 dark:bg-[#00E5FF]/14 dark:text-[#00E5FF]">
          Java
        </span>
      </motion.button>
    );
  };

  const renderPythonCard = (node: PolyglotNodeData) => {
    const iconUrl = SERVICE_SVG_ICONS[node.id] ?? iconFastapiUrl;
    const accent = isDark ? node.accentDark : node.accentLight;
    const isSelected = selectedId === node.id;
    const isHovered = hoveredId === node.id;
    const isCurrent = currentStepId === node.id;
    const highlighted = isSelected || isHovered || isCurrent;

    return (
      <motion.button
        key={node.id}
        type="button"
        onClick={() => setSelectedId(node.id)}
        onMouseEnter={() => setHoveredId(node.id)}
        onMouseLeave={() => setHoveredId(null)}
        whileHover={reducedMotion ? undefined : { y: -2 }}
        style={{
          borderColor: highlighted ? accent : undefined,
          boxShadow: highlighted
            ? isDark
              ? `0 12px 32px -8px rgba(0,0,0,0.45), 0 0 26px -6px ${accent}77, inset 0 1px 0 rgba(255,255,255,0.22)`
              : `0 14px 30px -8px ${accent}42, inset 0 1px 0 #FFFFFF`
            : undefined,
        }}
        className={`glass-service-card relative flex h-full w-full flex-col justify-between rounded-2xl p-3.5 text-left cursor-pointer ${
          highlighted ? 'brightness-110' : ''
        }`}
      >
        <div className="flex items-start justify-between gap-2">
          <div
            style={{
              borderColor: `${accent}77`,
              backgroundColor: `${accent}22`,
              boxShadow: isDark ? `0 0 18px -3px ${accent}66, inset 0 1px 0 rgba(255,255,255,0.18)` : undefined,
            }}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border p-1.5"
          >
            <img src={iconUrl} alt="" aria-hidden="true" className="h-full w-full object-contain" />
          </div>

          <span className="shrink-0 rounded-full border border-[#8050D8]/40 bg-[#8050D8]/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#8050D8] dark:border-[#B66CFF]/45 dark:bg-[#963CFF]/18 dark:text-[#C894FF]">
            AI
          </span>
        </div>

        <div className="mt-3">
          <div className="font-display text-[13px] font-bold leading-snug text-[#101B35] dark:text-[#F8FAFF]">
            {node.title}
          </div>
          <p className="mt-1 text-[11px] leading-relaxed text-[#475569] dark:text-[#CBD5EA]">{node.role}</p>
        </div>
      </motion.button>
    );
  };

  return (
    <div ref={containerRef} className="relative pt-4">
      {/* 1. Aligned Header & Simulation Controls Row */}
      <div className="relative z-10 mb-7 flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#009FBD]/35 bg-white/85 px-3 py-1 font-mono text-[11px] text-[#009FBD] backdrop-blur-md dark:border-[#00E5FF]/40 dark:bg-[#0F1937]/75 dark:text-[#00E5FF]">
            <GitBranch className="h-3.5 w-3.5" />
            AI SYSTEM ORCHESTRATION
          </div>
          <h3 className="mt-2.5 font-display text-2xl font-bold text-[#101B35] dark:text-[#F8FAFF] sm:text-3xl md:text-[2.15rem]">
            Interactive <span className="text-gradient-ai">Polyglot AI</span> Orchestrator
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5EA] sm:text-sm">
            Inspect any Java or Python AI service node, or run a live frontend simulation of an end-to-end polyglot
            execution flow.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 xl:shrink-0">
          {FLOW_SCENARIOS.map((sc, idx) => {
            const isSelectedScenario = scenarioIdx === idx;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => runSimulation(idx)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold backdrop-blur-md transition-all cursor-pointer ${
                  isSelectedScenario && isSimulating
                    ? 'btn-primary-gradient border-transparent'
                    : isSelectedScenario
                      ? 'border-[#2878E7]/60 bg-white/90 text-[#2878E7] shadow-md dark:border-[#00E5FF]/60 dark:bg-[#112046]/85 dark:text-[#00E5FF] dark:shadow-[0_0_22px_-6px_rgba(0,229,255,0.5)]'
                      : 'border-[#DCE5F2] bg-white/80 text-[#475569] hover:border-[#2878E7]/45 dark:border-[rgba(110,190,255,0.25)] dark:bg-[#0F1937]/70 dark:text-[#CBD5EA] dark:hover:border-[#00E5FF]/45'
                }`}
              >
                <Play className="h-3 w-3" />
                <span>{sc.label}</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={handleReset}
            title="Reset animation and selection"
            aria-label="Reset animation and selection"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#DCE5F2] bg-white/80 text-[#475569] backdrop-blur-md hover:border-[#8050D8]/50 hover:text-[#101B35] dark:border-[rgba(110,190,255,0.25)] dark:bg-[#0F1937]/70 dark:text-[#CBD5EA] dark:hover:border-[#B66CFF]/55 dark:hover:text-[#F8FAFF] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* 2. Three-Column Architecture: Left Java Layer | Center Multi-SVG Polyglot Mesh | Right Python AI Layer */}
      <div className="relative z-10 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(270px,0.92fr)_minmax(0,1.12fr)] xl:grid-cols-[minmax(0,1.04fr)_minmax(320px,0.95fr)_minmax(0,1.18fr)]">
        {/* LEFT: Java Enterprise Layer */}
        <div className="glass-panel glass-java flex h-full flex-col rounded-3xl p-4 sm:p-5">
          <div className="mb-3.5 flex items-center justify-between px-0.5">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#009FBD] dark:text-[#00E5FF]">
              Java Enterprise Layer
            </span>
            <span className="h-1.5 w-10 rounded-full bg-gradient-to-r from-[#059B78] to-[#009FBD] dark:from-[#00D9A0] dark:to-[#00E5FF]" />
          </div>
          <div className="grid flex-1 grid-cols-1 gap-3.5">
            {javaNodes.map((node) => renderJavaCard(node))}
          </div>
        </div>

        {/* CENTER: Multi-SVG Layered Polyglot AI Mesh + Animated Data Connection Paths */}
        <div className="relative flex flex-col items-center justify-center">
          {/* Left Animated SVG Data Connection Paths */}
          <svg
            className="pointer-events-none hidden lg:block absolute top-0 bottom-0 -left-6 h-full w-14 z-20"
            viewBox="0 0 56 320"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="conn-java" x1="0%" y1="50%" x2="100%" y2="50%">
                <stop offset="0%" stopColor={isDark ? '#00D9A0' : '#059B78'} />
                <stop offset="100%" stopColor={isDark ? '#00E5FF' : '#009FBD'} />
              </linearGradient>
            </defs>
            <path
              d="M 4 94 C 28 94, 28 160, 56 160"
              stroke="url(#conn-java)"
              strokeWidth="2.5"
              strokeOpacity={activeLayer === 'java' || isSimulating ? '0.95' : '0.55'}
              className={isSimulating ? 'polyglot-dash-flow-fast' : 'polyglot-dash-flow'}
            />
            <path
              d="M 4 226 C 28 226, 28 160, 56 160"
              stroke="url(#conn-java)"
              strokeWidth="2.5"
              strokeOpacity={activeLayer === 'java' || isSimulating ? '0.95' : '0.55'}
              className={isSimulating ? 'polyglot-dash-flow-fast' : 'polyglot-dash-flow'}
            />
            <circle cx="5" cy="94" r="4" fill={isDark ? '#00D9A0' : '#059B78'} />
            <circle cx="5" cy="226" r="4" fill={isDark ? '#00E5FF' : '#009FBD'} />
          </svg>

          {/* Right Animated SVG Data Connection Paths */}
          <svg
            className="pointer-events-none hidden lg:block absolute top-0 bottom-0 -right-6 h-full w-14 z-20"
            viewBox="0 0 56 320"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="conn-python" x1="0%" y1="50%" x2="100%" y2="50%">
                <stop offset="0%" stopColor={isDark ? '#00E5FF' : '#2878E7'} />
                <stop offset="100%" stopColor={isDark ? '#963CFF' : '#8050D8'} />
              </linearGradient>
            </defs>
            <path
              d="M 0 160 C 28 160, 28 94, 52 94"
              stroke="url(#conn-python)"
              strokeWidth="2.5"
              strokeOpacity={activeLayer === 'python' || isSimulating ? '0.95' : '0.55'}
              className={isSimulating ? 'polyglot-dash-flow-fast' : 'polyglot-dash-flow'}
            />
            <path
              d="M 0 160 C 28 160, 28 226, 52 226"
              stroke="url(#conn-python)"
              strokeWidth="2.5"
              strokeOpacity={activeLayer === 'python' || isSimulating ? '0.95' : '0.55'}
              className={isSimulating ? 'polyglot-dash-flow-fast' : 'polyglot-dash-flow'}
            />
            <circle cx="51" cy="94" r="4" fill={isDark ? '#168BFF' : '#2878E7'} />
            <circle cx="51" cy="226" r="4" fill={isDark ? '#963CFF' : '#8050D8'} />
          </svg>

          <PolyglotMeshStage isSimulating={isSimulating} activeLayer={activeLayer} theme={theme} />

          {isSimulating && activeStepIndex !== null && (
            <div className="mt-1 rounded-full border border-[#059B78]/40 bg-white/90 px-3 py-1 font-mono text-[10px] font-semibold text-[#059B78] backdrop-blur-md dark:border-[#00D9A0]/45 dark:bg-[#0C1630]/90 dark:text-[#00D9A0]">
              Step {activeStepIndex + 1}/{scenario.steps.length}:{' '}
              {POLYGLOT_NODES.find((n) => n.id === scenario.steps[activeStepIndex])?.shortTitle}
            </div>
          )}
        </div>

        {/* RIGHT: Python Applied AI Layer (Uniform 2x2 Grid) */}
        <div className="glass-panel glass-python flex h-full flex-col rounded-3xl p-4 sm:p-5">
          <div className="mb-3.5 flex items-center justify-between px-0.5">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#8050D8] dark:text-[#C894FF]">
              Python Applied AI Layer
            </span>
            <span className="h-1.5 w-10 rounded-full bg-gradient-to-r from-[#2878E7] to-[#8050D8] dark:from-[#168BFF] dark:to-[#963CFF]" />
          </div>
          <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
            {pythonNodes.map((node) => renderPythonCard(node))}
          </div>
        </div>
      </div>

      {/* 3. Balanced Two-Column Bottom Details & Active Flow Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedNode.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="glass-panel glass-nl2sql relative z-10 mt-6 rounded-2xl p-5 sm:p-6"
        >
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            {/* Left Column (50%): Selected Service Details */}
            <div className="flex flex-col justify-between lg:col-span-6 lg:border-r lg:border-[#DCE5F2] lg:pr-6 dark:lg:border-[rgba(110,190,255,0.22)]">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <div
                    style={{
                      borderColor: `${selectedAccent}77`,
                      backgroundColor: `${selectedAccent}22`,
                      boxShadow: isDark ? `0 0 18px -4px ${selectedAccent}66` : undefined,
                    }}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border p-1.5"
                  >
                    <img src={selectedIconUrl} alt="" aria-hidden="true" className="h-full w-full object-contain" />
                  </div>
                  <span className="font-display text-base font-bold text-[#101B35] dark:text-[#F8FAFF] sm:text-lg">
                    {selectedNode.title}
                  </span>
                  <span className="rounded-full border border-[#8050D8]/35 bg-[#8050D8]/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#8050D8] dark:border-[#963CFF]/45 dark:bg-[#963CFF]/20 dark:text-[#C894FF]">
                    {selectedNode.layer}
                  </span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5EA] sm:text-sm">
                  {selectedNode.summary}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {selectedNode.bullets.map((b, idx) => {
                  const BulletIcon = BULLET_ICONS[idx % BULLET_ICONS.length] ?? CheckCircle2;
                  return (
                    <span
                      key={b}
                      className="glass-elevated inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-[11px] text-[#475569] dark:text-[#CBD5EA]"
                    >
                      <BulletIcon className="h-3 w-3 text-[#009FBD] dark:text-[#00E5FF]" />
                      {b}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Right Column (50%): Active Flow Demonstration */}
            <div className="glass-elevated flex flex-col justify-between rounded-xl p-4 lg:col-span-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#009FBD] dark:text-[#00E5FF]">
                    <Play className="h-3 w-3" />
                    <span>Active Flow Demonstration: {scenario.label}</span>
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                      isSimulating
                        ? 'bg-[#00E5FF]/15 text-[#00E5FF]'
                        : 'bg-[#059B78]/15 text-[#059B78] dark:bg-[#00D9A0]/18 dark:text-[#00D9A0]'
                    }`}
                  >
                    {isSimulating ? 'Running' : 'Ready'}
                  </span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5EA] sm:text-[13px]">
                  {scenario.summary}
                </p>
              </div>
              <div className="mt-3 border-t border-[#DCE5F2] pt-2.5 font-mono text-[11px] text-[#64748B] dark:border-[rgba(110,190,255,0.18)] dark:text-[#93A4C4]">
                Stack: {selectedNode.stack}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Subtle Neon Horizon Divider */}
      <div
        className="mt-12 h-[1px] w-full bg-gradient-to-r from-transparent via-[#2878E7]/45 to-transparent dark:via-[#00E5FF]/60"
        aria-hidden="true"
      />
    </div>
  );
}
