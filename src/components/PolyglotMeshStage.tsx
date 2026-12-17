import javaLogoUrl from '../assets/polyglot/java-logo.svg';
import pythonLogoUrl from '../assets/polyglot/python-logo.svg';
import processorTopUrl from '../assets/polyglot/processor-top.svg';
import processorMiddleUrl from '../assets/polyglot/processor-middle.svg';
import processorBottomUrl from '../assets/polyglot/processor-bottom.svg';
import orbitalRingCyanUrl from '../assets/polyglot/orbital-ring-cyan.svg';
import orbitalRingPurpleUrl from '../assets/polyglot/orbital-ring-purple.svg';
import floatingCubeUrl from '../assets/polyglot/floating-cube.svg';
import platformBaseUrl from '../assets/polyglot/platform-base.svg';

interface PolyglotMeshStageProps {
  isSimulating: boolean;
  activeLayer: 'java' | 'python' | 'both';
  theme: 'dark' | 'light';
}

const PARTICLES = [
  { id: 'p1', top: '12%', left: '16%', size: 8, color: '#00E5FF', delay: '0s' },
  { id: 'p2', top: '18%', right: '14%', size: 7, color: '#B66CFF', delay: '0.6s' },
  { id: 'p3', top: '44%', left: '6%', size: 6, color: '#168BFF', delay: '1.1s' },
  { id: 'p4', top: '42%', right: '6%', size: 7, color: '#00D9A0', delay: '0.4s' },
  { id: 'p5', bottom: '20%', left: '14%', size: 6, color: '#963CFF', delay: '0.9s' },
  { id: 'p6', bottom: '18%', right: '16%', size: 8, color: '#00E5FF', delay: '1.4s' },
];

export function PolyglotMeshStage({ isSimulating, activeLayer, theme }: PolyglotMeshStageProps) {
  const isDark = theme === 'dark';

  return (
    <div className="relative mx-auto flex h-[300px] w-full max-w-[380px] select-none items-center justify-center sm:h-[340px] lg:h-[370px]">
      {/* Soft Ambient Backlight */}
      <div
        className={`pointer-events-none absolute h-56 w-56 rounded-full blur-3xl transition-opacity duration-500 ${
          isSimulating ? 'opacity-95' : 'opacity-70'
        }`}
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(0,229,255,0.28) 0%, rgba(150,60,255,0.25) 55%, transparent 78%)'
            : 'radial-gradient(circle, rgba(0,159,189,0.22) 0%, rgba(128,80,216,0.18) 55%, transparent 78%)',
        }}
        aria-hidden="true"
      />

      {/* 1. Separate SVG: Glowing Circular Base Platform */}
      <img
        src={platformBaseUrl}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1 left-1/2 w-[92%] -translate-x-1/2 opacity-95"
      />

      {/* 2. Separate SVGs: Independently Rotating Orbital Rings */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        aria-hidden="true"
      >
        <img
          src={orbitalRingCyanUrl}
          alt=""
          className="polyglot-orbit-cw absolute w-[98%] opacity-80"
        />
        <img
          src={orbitalRingPurpleUrl}
          alt=""
          className="polyglot-orbit-ccw absolute w-[94%] opacity-75"
        />
      </div>

      {/* 3. Separate SVGs: Individual Floating 3D Cubes */}
      <img
        src={floatingCubeUrl}
        alt=""
        aria-hidden="true"
        className="polyglot-cube-drift pointer-events-none absolute top-5 left-6 w-8 opacity-90 sm:w-9"
      />
      <img
        src={floatingCubeUrl}
        alt=""
        aria-hidden="true"
        style={{ animationDelay: '1.1s' }}
        className="polyglot-cube-drift pointer-events-none absolute top-8 right-5 w-7 opacity-85 sm:w-8"
      />
      <img
        src={floatingCubeUrl}
        alt=""
        aria-hidden="true"
        style={{ animationDelay: '2.0s' }}
        className="polyglot-cube-drift pointer-events-none absolute bottom-12 left-7 w-7 opacity-80"
      />
      <img
        src={floatingCubeUrl}
        alt=""
        aria-hidden="true"
        style={{ animationDelay: '0.6s' }}
        className="polyglot-cube-drift pointer-events-none absolute bottom-14 right-7 w-8 opacity-85"
      />

      {/* 4. Separate SVG Elements: Individual Glowing Floating Particles */}
      {PARTICLES.map((p) => (
        <svg
          key={p.id}
          viewBox="0 0 16 16"
          aria-hidden="true"
          style={{
            top: p.top,
            bottom: p.bottom,
            left: p.left,
            right: p.right,
            width: `${p.size * 2}px`,
            height: `${p.size * 2}px`,
            animationDelay: p.delay,
          }}
          className="polyglot-particle-float pointer-events-none absolute"
        >
          <circle cx="8" cy="8" r="7" fill={p.color} fillOpacity="0.22" />
          <circle cx="8" cy="8" r="3.2" fill={p.color} />
        </svg>
      ))}

      {/* 5. Layered Processor Stack (Each Layer is an Individual SVG Animated Independently) */}
      <div className="relative z-10 flex h-[245px] w-[280px] items-center justify-center sm:h-[265px] sm:w-[320px]">
        {/* Bottom Processor Platform SVG */}
        <img
          src={processorBottomUrl}
          alt="Polyglot AI Mesh Base Layer"
          className="polyglot-layer-bot pointer-events-none absolute bottom-2 left-1/2 w-[94%] -translate-x-1/2 drop-shadow-[0_14px_26px_rgba(0,0,0,0.65)]"
        />

        {/* Middle Processor Layer SVG */}
        <img
          src={processorMiddleUrl}
          alt="Polyglot AI Mesh Energy Core Layer"
          className={`polyglot-layer-mid pointer-events-none absolute bottom-[44px] left-1/2 w-[88%] -translate-x-1/2 transition-all duration-300 ${
            isSimulating ? 'brightness-125 drop-shadow-[0_0_24px_rgba(0,229,255,0.65)]' : ''
          }`}
        />

        {/* Top Processor Platform SVG */}
        <img
          src={processorTopUrl}
          alt="Polyglot AI Mesh Top Platform"
          className="polyglot-layer-top pointer-events-none absolute top-1 left-1/2 w-[96%] -translate-x-1/2 drop-shadow-[0_12px_28px_rgba(22,139,255,0.35)]"
        />

        {/* 6. Official Java & Python SVG Logos Positioned on Top Processor Surface */}
        <div className="polyglot-layer-top pointer-events-none absolute top-[54px] left-1/2 flex -translate-x-1/2 items-center gap-5 sm:top-[60px] sm:gap-6">
          <div
            className={`polyglot-logo-glow flex h-11 w-11 items-center justify-center rounded-xl border p-1.5 backdrop-blur-md transition-transform sm:h-12 sm:w-12 ${
              activeLayer === 'java' || isSimulating ? 'scale-110' : ''
            } border-[#FFB52E]/45 bg-[#071636]/75`}
          >
            <img src={javaLogoUrl} alt="Java Logo" className="h-full w-full object-contain" />
          </div>

          <div
            className={`polyglot-logo-glow flex h-11 w-11 items-center justify-center rounded-xl border p-1.5 backdrop-blur-md transition-transform sm:h-12 sm:w-12 ${
              activeLayer === 'python' || isSimulating ? 'scale-110' : ''
            } border-[#00E5FF]/45 bg-[#071636]/75`}
            style={{ animationDelay: '0.8s' }}
          >
            <img src={pythonLogoUrl} alt="Python Logo" className="h-full w-full object-contain" />
          </div>
        </div>

        {/* 7. Polyglot AI Mesh Center Pill Badge */}
        <div className="polyglot-layer-mid pointer-events-none absolute bottom-[62px] left-1/2 -translate-x-1/2">
          <div
            className={`rounded-full border px-4 py-1 font-display text-xs font-bold tracking-wide shadow-lg backdrop-blur-md whitespace-nowrap sm:text-[13px] ${
              isDark
                ? 'border-[#00E5FF]/60 bg-[#081535]/92 text-[#F5F7FF] shadow-[0_0_24px_-4px_rgba(0,229,255,0.55)]'
                : 'border-[#2878E7]/50 bg-white/95 text-[#101B35] shadow-md'
            }`}
          >
            Polyglot{' '}
            <span className="text-[#009FBD] dark:text-[#00E5FF]">AI Mesh</span>
          </div>
        </div>
      </div>
    </div>
  );
}
