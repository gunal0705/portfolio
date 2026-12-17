import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, CheckCircle2, Code2, Database, Play, RotateCcw, ShieldCheck } from 'lucide-react';
import { AI_PIPELINES } from '../data/resumeData';
import { Pipeline3DCanvas } from './Pipeline3DCanvas';

interface AISystemsLabProps {
  theme: 'dark' | 'light';
}

export function AISystemsLab({ theme }: AISystemsLabProps) {
  const [selectedId, setSelectedId] = useState<'nl2sql' | 'tutor-ai' | 'rag-chatbot'>('nl2sql');
  const [activeNodeIndex, setActiveNodeIndex] = useState<number | null>(2);
  const [promptIdx, setPromptIdx] = useState(0);
  const [visibleSteps, setVisibleSteps] = useState<number>(5);
  const [isSimulating, setIsSimulating] = useState(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const pipeline = AI_PIPELINES.find((p) => p.id === selectedId) ?? AI_PIPELINES[0];
  const activePrompt = pipeline.samplePrompts[promptIdx] ?? pipeline.samplePrompts[0];
  const selectedNode = activeNodeIndex !== null ? pipeline.nodes[activeNodeIndex] : null;
  const totalSteps = activePrompt.trace.length;
  const progressPct = Math.round((visibleSteps / totalSteps) * 100);

  const handleSelectPipeline = (id: 'nl2sql' | 'tutor-ai' | 'rag-chatbot') => {
    clearTimers();
    setSelectedId(id);
    setPromptIdx(0);
    setActiveNodeIndex(2);
    const nextPipeline = AI_PIPELINES.find((p) => p.id === id) ?? AI_PIPELINES[0];
    setVisibleSteps(nextPipeline.samplePrompts[0].trace.length);
    setIsSimulating(false);
  };

  const runTraceSimulation = (idx: number) => {
    clearTimers();
    setPromptIdx(idx);
    setVisibleSteps(0);
    setIsSimulating(true);
    setActiveNodeIndex(0);

    const total = (pipeline.samplePrompts[idx] ?? pipeline.samplePrompts[0]).trace.length;
    for (let s = 1; s <= total; s++) {
      const tid = window.setTimeout(() => {
        setVisibleSteps(s);
        setActiveNodeIndex(Math.min(s - 1, pipeline.nodes.length - 1));
        if (s === total) {
          const endTid = window.setTimeout(() => setIsSimulating(false), 650);
          timersRef.current.push(endTid);
        }
      }, s * 550);
      timersRef.current.push(tid);
    }
  };

  const handleResetTrace = () => {
    clearTimers();
    setIsSimulating(false);
    setActiveNodeIndex(2);
    setVisibleSteps(totalSteps);
  };

  return (
    <section id="ai-lab" className="section-pad relative">
      <div className="container-xl relative">
        {/* Header + Pipeline Pill Tabs */}
        <div className="mb-9 flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#009FBD]/35 bg-white/85 px-3 py-1 text-xs font-mono text-[#009FBD] backdrop-blur-md dark:border-[#00E5FF]/40 dark:bg-[#0F1937]/75 dark:text-[#00E5FF]">
              <Bot className="h-3.5 w-3.5" />
              RAG &amp; AGENTIC AI SYSTEMS
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#101B35] dark:text-[#F8FAFF] md:text-4xl">
              Production <span className="text-gradient-ai">RAG &amp; LangGraph</span> Systems in 3D
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#475569] dark:text-[#CBD5EA] md:text-base">
              Inspect the polyglot AI architectures built for Edumaat ERP and Edumaat SaaS: multi-service NL2SQL with
              SQLGlot validation, tenant-isolated Tutor AI, and a Qdrant-powered User Guide RAG chatbot.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {AI_PIPELINES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectPipeline(item.id)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold backdrop-blur-md transition-all cursor-pointer ${
                  selectedId === item.id
                    ? 'btn-primary-gradient border-transparent'
                    : 'border-[#DCE5F2] bg-white/80 text-[#475569] hover:border-[#2878E7]/45 hover:text-[#101B35] dark:border-[rgba(110,190,255,0.25)] dark:bg-[#0F1937]/70 dark:text-[#CBD5EA] dark:hover:border-[#00E5FF]/45 dark:hover:text-[#F8FAFF]'
                }`}
              >
                {item.name.split(' – ')[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
          {/* Left Open Stage: Floating Header Card + 5 Glowing Stage Cards on Platform */}
          <div className="flex flex-col justify-between lg:col-span-7">
            {/* Floating Header Glass Card */}
            <div className="glass-panel glass-rag mb-2 max-w-xl rounded-2xl p-4 sm:p-5">
              <h3 className="font-display text-lg font-bold text-[#101B35] dark:text-[#F8FAFF]">{pipeline.name}</h3>
              <p className="mt-0.5 text-xs text-[#64748B] dark:text-[#CBD5EA]">{pipeline.tagline}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-[#059B78]/35 bg-[#059B78]/12 px-3 py-1 font-mono text-[11px] font-semibold text-[#059B78] dark:border-[#00D9A0]/45 dark:bg-[#00D9A0]/16 dark:text-[#00D9A0]">
                  {pipeline.protocol}
                </span>
                <span className="rounded-full border border-[#8050D8]/35 bg-[#8050D8]/12 px-3 py-1 font-mono text-[11px] font-semibold text-[#8050D8] dark:border-[#963CFF]/45 dark:bg-[#963CFF]/18 dark:text-[#C894FF]">
                  {pipeline.scopeMetric}
                </span>
              </div>
            </div>

            {/* 5-Stage 3D Cubes & Circular Neon Platform */}
            <Pipeline3DCanvas
              pipeline={pipeline}
              activeNodeIndex={activeNodeIndex}
              completedCount={visibleSteps}
              isSimulating={isSimulating}
              onSelectNode={(idx) => setActiveNodeIndex(idx)}
              theme={theme}
            />

            {/* Selected Stage Detailed Inspector */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedNode?.id ?? 'empty'}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
                className="glass-panel glass-rag mt-4 rounded-2xl px-4 py-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Database className="h-4 w-4 shrink-0 text-[#009FBD] dark:text-[#00E5FF]" />
                    {selectedNode ? (
                      <div className="text-xs sm:text-sm">
                        <span className="font-display font-bold text-[#101B35] dark:text-[#F8FAFF]">
                          Stage 0{(activeNodeIndex ?? 0) + 1}: {selectedNode.label}
                        </span>
                        <span className="mx-2 text-[#64748B] dark:text-[#93A4C4]">·</span>
                        <span className="text-[#475569] dark:text-[#CBD5EA]">{selectedNode.role}</span>
                      </div>
                    ) : (
                      <span className="text-xs text-[#64748B] dark:text-[#93A4C4]">
                        Click any stage card above to inspect its capabilities
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-[11px] text-[#009FBD] dark:text-[#00E5FF]">{pipeline.badge}</span>
                </div>

                {selectedNode && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {selectedNode.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="glass-elevated rounded-md px-2.5 py-0.5 font-mono text-[10px] text-[#475569] dark:text-[#CBD5EA]"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Live Execution Trace Glass Panel */}
          <div className="glass-panel glass-rag flex flex-col justify-between rounded-3xl p-5 lg:col-span-5">
            <div>
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Code2 className="h-4 w-4 text-[#009FBD] dark:text-[#00E5FF]" />
                  <h3 className="font-display text-base font-semibold text-[#101B35] dark:text-[#F8FAFF]">
                    Live Execution Trace
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                      isSimulating
                        ? 'border-[#009FBD]/40 bg-[#009FBD]/15 text-[#009FBD] dark:border-[#00E5FF]/45 dark:bg-[#00E5FF]/18 dark:text-[#00E5FF]'
                        : 'border-[#059B78]/40 bg-[#059B78]/12 text-[#059B78] dark:border-[#00D9A0]/45 dark:bg-[#00D9A0]/18 dark:text-[#00D9A0]'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isSimulating ? 'bg-[#009FBD] dark:bg-[#00E5FF] animate-pulse' : 'bg-[#059B78] dark:bg-[#00D9A0]'
                      }`}
                    />
                    {isSimulating ? `Executing ${visibleSteps}/${totalSteps}` : 'Trace Ready'}
                  </span>
                  <button
                    type="button"
                    onClick={handleResetTrace}
                    className="rounded-lg border border-[#DCE5F2] p-1 text-[#64748B] hover:bg-[#EDF2FA] hover:text-[#101B35] dark:border-[rgba(110,190,255,0.25)] dark:text-[#93A4C4] dark:hover:bg-[#162752] dark:hover:text-[#F8FAFF] cursor-pointer"
                    title="Reset trace"
                    aria-label="Reset trace"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Dynamic Progress Bar */}
              <div className="mb-4">
                <div className="mb-1 flex items-center justify-between font-mono text-[10px] text-[#64748B] dark:text-[#93A4C4]">
                  <span>Frontend Pipeline Demonstration</span>
                  <span className="font-semibold text-[#009FBD] dark:text-[#00E5FF]">{progressPct}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#DCE5F2] dark:bg-[rgba(110,190,255,0.16)]">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-[#009FBD] via-[#2878E7] to-[#8050D8] shadow-[0_0_12px_rgba(0,229,255,0.55)] dark:from-[#00E5FF] dark:via-[#168BFF] dark:to-[#963CFF]"
                    initial={false}
                    animate={{ width: `${progressPct}%` }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                  />
                </div>
              </div>

              {/* Sample Query Buttons */}
              <div className="mb-4 space-y-2">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#64748B] dark:text-[#93A4C4]">
                  Run Pipeline Demonstration
                </div>
                {pipeline.samplePrompts.map((sp, idx) => (
                  <button
                    key={sp.prompt}
                    type="button"
                    onClick={() => runTraceSimulation(idx)}
                    className={`glass-service-card flex w-full items-start justify-between gap-3 rounded-xl p-3 text-left text-xs cursor-pointer ${
                      promptIdx === idx
                        ? 'border-[#8050D8]/55 bg-[#8050D8]/12 text-[#101B35] dark:border-[#963CFF]/55 dark:bg-[#963CFF]/18 dark:text-[#F8FAFF]'
                        : 'text-[#475569] hover:border-[#2878E7]/45 dark:text-[#CBD5EA] dark:hover:border-[#00E5FF]/45'
                    }`}
                  >
                    <span className="leading-relaxed">"{sp.prompt}"</span>
                    <span className="mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#009FBD]/15 px-2 py-1 font-mono text-[10px] font-semibold text-[#009FBD] dark:bg-[#00E5FF]/20 dark:text-[#00E5FF]">
                      <Play className="h-2.5 w-2.5" /> Run
                    </span>
                  </button>
                ))}
              </div>

              {/* Dynamic Vertical Progress Line + Trace Steps */}
              <div className="relative space-y-2.5 pl-4">
                <div
                  className="absolute top-2 bottom-2 left-1.5 w-[2px] rounded-full bg-[#DCE5F2] dark:bg-[rgba(110,190,255,0.18)]"
                  aria-hidden="true"
                />
                <motion.div
                  className="absolute top-2 left-1.5 w-[2px] rounded-full bg-gradient-to-b from-[#009FBD] via-[#2878E7] to-[#8050D8] shadow-[0_0_8px_rgba(0,229,255,0.55)] dark:from-[#00E5FF] dark:via-[#168BFF] dark:to-[#963CFF]"
                  initial={false}
                  animate={{ height: `${Math.max(0, ((visibleSteps - 0.3) / totalSteps) * 100)}%` }}
                  transition={{ duration: 0.35 }}
                  aria-hidden="true"
                />

                {activePrompt.trace.map((item, idx) => {
                  const completed = idx < visibleSteps;
                  const isActiveStage = isSimulating && idx === visibleSteps - 1;
                  const isSelectedStage = activeNodeIndex === idx;

                  return (
                    <motion.div
                      key={item.step}
                      initial={false}
                      animate={{
                        opacity: completed ? 1 : 0.45,
                        x: isActiveStage || isSelectedStage ? 3 : 0,
                      }}
                      transition={{ duration: 0.25 }}
                      onClick={() => setActiveNodeIndex(idx)}
                      className={`glass-service-card relative cursor-pointer rounded-xl px-3.5 py-2.5 ${
                        isActiveStage || isSelectedStage
                          ? 'border-[#2878E7]/65 shadow-[0_0_22px_-6px_rgba(0,229,255,0.45)] dark:border-[#00E5FF]/60 dark:bg-[#142552]/80'
                          : completed
                            ? ''
                            : 'opacity-55'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-[#009FBD] dark:text-[#00E5FF]">
                          {item.step}
                        </span>
                        {completed ? (
                          item.status === 'verified' ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#059B78]/15 px-2 py-0.5 font-mono text-[10px] text-[#059B78] dark:bg-[#00D9A0]/18 dark:text-[#00D9A0]">
                              <ShieldCheck className="h-3 w-3" /> {isActiveStage ? 'Executing' : 'Validated'}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#009FBD]/15 px-2 py-0.5 font-mono text-[10px] text-[#009FBD] dark:bg-[#00E5FF]/18 dark:text-[#00E5FF]">
                              <CheckCircle2 className="h-3 w-3" /> {isActiveStage ? 'Executing' : 'Completed'}
                            </span>
                          )
                        ) : (
                          <span className="font-mono text-[10px] text-[#64748B] dark:text-[#93A4C4]">Queued</span>
                        )}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5EA]">{item.detail}</p>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Output Box */}
            <div className="glass-elevated mt-4 rounded-2xl border-[#059B78]/35 bg-[#059B78]/10 p-3.5 dark:border-[#00D9A0]/35 dark:bg-[#00D9A0]/12">
              <div className="mb-1 font-mono text-[10px] uppercase tracking-wider text-[#059B78] dark:text-[#00D9A0]">
                Simulated Pipeline Output (Demo)
              </div>
              <p className="text-xs leading-relaxed text-[#101B35] dark:text-[#F8FAFF]">{activePrompt.output}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
