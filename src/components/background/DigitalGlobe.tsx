import { HeroNeuralCanvas } from '../HeroNeuralCanvas';

interface DigitalGlobeProps {
  theme: 'dark' | 'light';
}

const GLOBE_TECH_NODES = [
  { label: 'Java · Spring Boot', pos: 'top-[22%] right-[7%] xl:right-[9%]', accent: 'border-[#00E5FF]/45 text-[#00E5FF]' },
  { label: 'LangGraph · RAG', pos: 'top-[48%] right-[3%] xl:right-[5%]', accent: 'border-[#963CFF]/45 text-[#B66CFF]' },
  { label: 'Qdrant · NL2SQL', pos: 'bottom-[26%] right-[9%] xl:right-[12%]', accent: 'border-[#00D9A0]/45 text-[#00D9A0]' },
];

/**
 * Homepage-only Digital Globe centerpiece.
 * Renders the 3D WebGL neural sphere, glowing network points, connected lines,
 * orbital rings, and floating tech emblems exclusively in the Hero section.
 */
export function DigitalGlobe({ theme }: DigitalGlobeProps) {
  return (
    <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden" aria-hidden="true">
      <HeroNeuralCanvas theme={theme} />

      {/* Subtle Floating Technology Indicators Around the Digital Globe (Desktop only) */}
      <div className="hidden lg:block">
        {GLOBE_TECH_NODES.map((node, idx) => (
          <div
            key={node.label}
            style={{ animationDelay: `${idx * 0.8}s` }}
            className={`animate-float-slow glass-panel absolute ${node.pos} rounded-full px-3 py-1 font-mono text-[10px] font-semibold backdrop-blur-md ${
              theme === 'dark' ? node.accent : 'border-[#2878E7]/35 text-[#101B35]'
            }`}
          >
            {node.label}
          </div>
        ))}
      </div>
    </div>
  );
}
