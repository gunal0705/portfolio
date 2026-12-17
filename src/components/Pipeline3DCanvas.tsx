import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BarChart3, Database, MessageSquare, ShieldCheck, Workflow } from 'lucide-react';
import type { AIPipelineSpec } from '../data/resumeData';
import { use3DSceneState } from '../hooks/use3DSceneState';

interface Pipeline3DCanvasProps {
  pipeline: AIPipelineSpec;
  activeNodeIndex: number | null;
  completedCount: number;
  isSimulating: boolean;
  onSelectNode: (index: number) => void;
  theme?: 'dark' | 'light';
}

const STAGE_STYLES_DARK = [
  { color: '#168BFF', bg: 'from-[#168BFF]/26 via-[#11234E]/70 to-[#0C1738]/76', glow: 'rgba(22, 139, 255, 0.45)' },
  { color: '#963CFF', bg: 'from-[#963CFF]/26 via-[#28164F]/70 to-[#140D36]/76', glow: 'rgba(150, 60, 255, 0.45)' },
  { color: '#00E5FF', bg: 'from-[#00E5FF]/24 via-[#0E2B52]/70 to-[#0A1B39]/76', glow: 'rgba(0, 229, 255, 0.45)' },
  { color: '#00D9A0', bg: 'from-[#00D9A0]/24 via-[#0C3536]/70 to-[#082126]/76', glow: 'rgba(0, 217, 160, 0.45)' },
  { color: '#FFB52E', bg: 'from-[#FFB52E]/24 via-[#402A12]/70 to-[#24180B]/76', glow: 'rgba(255, 181, 46, 0.45)' },
];

const STAGE_STYLES_LIGHT = [
  { color: '#2878E7', bg: 'from-[#E2EEFF]/85 via-[#F4F8FF]/80 to-white/75', glow: 'rgba(40, 120, 231, 0.25)' },
  { color: '#8050D8', bg: 'from-[#EFE6FF]/85 via-[#F8F3FF]/80 to-white/75', glow: 'rgba(128, 80, 216, 0.25)' },
  { color: '#009FBD', bg: 'from-[#DCF6FC]/85 via-[#F0FCFF]/80 to-white/75', glow: 'rgba(0, 159, 189, 0.25)' },
  { color: '#059B78', bg: 'from-[#DCF8EF]/85 via-[#F1FCF8]/80 to-white/75', glow: 'rgba(5, 155, 120, 0.25)' },
  { color: '#D99412', bg: 'from-[#FDF2DA]/85 via-[#FFF8EA]/80 to-white/75', glow: 'rgba(217, 148, 18, 0.25)' },
];

const STAGE_ICONS = [MessageSquare, Database, Workflow, ShieldCheck, BarChart3];

export function Pipeline3DCanvas({
  pipeline,
  activeNodeIndex,
  completedCount,
  isSimulating,
  onSelectNode,
  theme = 'dark',
}: Pipeline3DCanvasProps) {
  const { containerRef, reducedMotion } = use3DSceneState();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const isDark = theme === 'dark';
  const palette = isDark ? STAGE_STYLES_DARK : STAGE_STYLES_LIGHT;

  return (
    <div ref={containerRef} className="relative pt-4 pb-6">
      {isSimulating && activeNodeIndex !== null && (
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#059B78]/40 bg-white/90 px-3 py-1 font-mono text-[10px] font-semibold text-[#059B78] backdrop-blur-md dark:border-[#00D9A0]/45 dark:bg-[#0C1630]/90 dark:text-[#00D9A0]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#059B78] dark:bg-[#00D9A0] animate-pulse" />
          Executing Stage 0{activeNodeIndex + 1} / 0{pipeline.nodes.length}: {pipeline.nodes[activeNodeIndex]?.label}
        </div>
      )}

      {/* Stage Container with Soft Ambient Glow & Circular Neon Platform Underneath */}
      <div className="relative mx-auto flex flex-col items-center justify-center py-4">
        {/* Soft Radial Illumination Behind the 5 Pipeline Stages */}
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 h-48 w-[88%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
          style={{
            background: isDark
              ? 'radial-gradient(ellipse at center, rgba(22,139,255,0.22) 0%, rgba(150,60,255,0.16) 50%, transparent 78%)'
              : 'radial-gradient(ellipse at center, rgba(40,120,231,0.16) 0%, rgba(128,80,216,0.10) 50%, transparent 78%)',
          }}
          aria-hidden="true"
        />
        {/* Glowing Circular Elliptical Platform SVG (Positioned Beneath the 5 Cubes) */}
        <svg
          viewBox="0 0 820 170"
          className="pointer-events-none hidden md:block absolute -bottom-5 left-1/2 w-[104%] max-w-[820px] -translate-x-1/2 select-none"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="platform-fill" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={isDark ? '#168BFF' : '#2878E7'} stopOpacity={isDark ? '0.28' : '0.18'} />
              <stop offset="65%" stopColor={isDark ? '#00E5FF' : '#009FBD'} stopOpacity={isDark ? '0.16' : '0.10'} />
              <stop offset="100%" stopColor={isDark ? '#05091B' : '#F4F7FC'} stopOpacity="0" />
            </radialGradient>
            <linearGradient id="platform-ring-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={isDark ? '#00E5FF' : '#009FBD'} />
              <stop offset="50%" stopColor={isDark ? '#168BFF' : '#2878E7'} />
              <stop offset="100%" stopColor={isDark ? '#963CFF' : '#8050D8'} />
            </linearGradient>
          </defs>
          <ellipse cx="410" cy="96" rx="392" ry="62" fill="url(#platform-fill)" />
          <ellipse
            cx="410"
            cy="96"
            rx="388"
            ry="58"
            fill="none"
            stroke="url(#platform-ring-grad)"
            strokeWidth="3"
            opacity={isDark ? 0.85 : 0.6}
          />
          <ellipse
            cx="410"
            cy="96"
            rx="338"
            ry="46"
            fill="none"
            stroke={isDark ? '#963CFF' : '#8050D8'}
            strokeWidth="1.6"
            opacity={isDark ? 0.5 : 0.35}
          />
        </svg>

        {/* 5 Glossy Bevelled Stage Blocks + Glowing Arrows */}
        <div className="relative z-10 grid w-full grid-cols-2 gap-3 sm:grid-cols-3 md:flex md:items-center md:justify-between md:gap-1.5">
          {pipeline.nodes.map((node, idx) => {
            const st = palette[idx % 5];
            const Icon = STAGE_ICONS[idx % STAGE_ICONS.length];
            const isSelected = activeNodeIndex === idx;
            const isHovered = hoveredIdx === idx;
            const isExecuting = isSimulating && activeNodeIndex === idx;
            const isCompleted = idx < completedCount;
            const active = isSelected || isHovered || isExecuting;
            const arrowLit = idx < completedCount - 1 || isSimulating;

            return (
              <div key={node.id} className="flex items-center justify-center gap-1.5 md:flex-1">
                <motion.button
                  type="button"
                  onClick={() => onSelectNode(idx)}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  animate={
                    reducedMotion
                      ? undefined
                      : {
                          y: active ? -8 : [0, -3, 0],
                          scale: active ? 1.05 : 1,
                        }
                  }
                  transition={
                    active
                      ? { duration: 0.2 }
                      : { duration: 3.4 + idx * 0.25, repeat: Infinity, ease: 'easeInOut' }
                  }
                  style={{
                    borderColor: active ? st.color : `${st.color}70`,
                    backdropFilter: 'blur(18px) saturate(150%)',
                    WebkitBackdropFilter: 'blur(18px) saturate(150%)',
                    boxShadow: active
                      ? `0 16px 34px -10px ${st.glow}, 0 0 26px -4px ${st.glow}, inset 0 1px 0 rgba(255,255,255,0.48)`
                      : `0 10px 26px -12px ${st.glow}, inset 0 1px 0 rgba(255,255,255,0.28)`,
                  }}
                  className={`group relative flex h-[126px] w-full flex-col items-center justify-center gap-2 rounded-2xl border border-b-[3px] bg-gradient-to-br px-2.5 py-3 text-center transition-all cursor-pointer md:h-[132px] ${st.bg} ${
                    !isCompleted && isSimulating ? 'opacity-55' : 'opacity-100'
                  }`}
                >
                  {/* Top Specular Gloss Reflection */}
                  <div
                    className="pointer-events-none absolute inset-x-2 top-1 h-5 rounded-t-xl bg-gradient-to-b from-white/25 to-transparent dark:from-white/18"
                    aria-hidden="true"
                  />

                  {/* Glowing Icon Badge */}
                  <div
                    style={{
                      borderColor: `${st.color}88`,
                      backgroundColor: `${st.color}24`,
                      color: isDark ? '#F5F7FF' : st.color,
                      boxShadow: isDark ? `0 0 18px -2px ${st.glow}` : undefined,
                    }}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border"
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  {/* Stage Label */}
                  <div className="font-display text-[12px] font-bold leading-tight text-[#101B35] dark:text-[#F5F7FF]">
                    {idx + 1}. {node.label}
                  </div>
                </motion.button>

                {/* Glowing Connector Arrow Between Stages */}
                {idx < pipeline.nodes.length - 1 && (
                  <div className="hidden md:flex shrink-0 items-center justify-center">
                    <ArrowRight
                      style={{ color: arrowLit ? st.color : undefined }}
                      className={`h-4 w-4 transition-all ${
                        arrowLit
                          ? 'opacity-100 drop-shadow-[0_0_8px_currentColor]'
                          : 'text-[#64748B]/50 dark:text-[#8292AF]/45'
                      }`}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
