import { AmbientGlow } from './AmbientGlow';
import { FloatingParticles } from './FloatingParticles';
import { ParticleWave } from './ParticleWave';

interface GlobalAnimatedBackgroundProps {
  theme: 'dark' | 'light';
}

/**
 * Unified Global Animated AI Background rendered once at the application layout level.
 * Stays continuous behind all 7 sections (Home, About, AI Lab, Experience, Projects, Skills, Contact)
 * without restarting animations or duplicating canvases during scrolling.
 */
export function GlobalAnimatedBackground({ theme }: GlobalAnimatedBackgroundProps) {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <AmbientGlow theme={theme} />
      <ParticleWave theme={theme} />
      <FloatingParticles theme={theme} />
    </div>
  );
}
