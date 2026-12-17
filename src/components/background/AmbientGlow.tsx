interface AmbientGlowProps {
  theme: 'dark' | 'light';
}

export function AmbientGlow({ theme }: AmbientGlowProps) {
  const isDark = theme === 'dark';

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Base Atmospheric Gradient */}
      <div
        className="absolute inset-0 transition-colors duration-500"
        style={{
          background: isDark
            ? 'linear-gradient(180deg, #05091B 0%, #070D24 50%, #05091B 100%)'
            : 'linear-gradient(180deg, #F4F7FC 0%, #EDF2FA 52%, #F4F7FC 100%)',
        }}
      />

      {/* Fine Technology Grid Texture */}
      <div className="spatial-grid-bg absolute inset-0 opacity-95" />

      {/* Left Side: Cyan, Turquoise & Electric Blue Ambient Illumination */}
      <div
        className="absolute -top-32 -left-32 h-[540px] w-[540px] rounded-full blur-[120px] transition-opacity duration-500"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(0, 229, 255, 0.16) 0%, rgba(22, 139, 255, 0.10) 45%, transparent 72%)'
            : 'radial-gradient(circle, rgba(0, 159, 189, 0.11) 0%, rgba(40, 120, 231, 0.07) 48%, transparent 74%)',
        }}
      />

      {/* Right Side: Purple & Violet Radial Lighting */}
      <div
        className="absolute top-1/4 -right-32 h-[580px] w-[580px] rounded-full blur-[130px] transition-opacity duration-500"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(150, 60, 255, 0.18) 0%, rgba(182, 108, 255, 0.09) 48%, transparent 74%)'
            : 'radial-gradient(circle, rgba(128, 80, 216, 0.11) 0%, rgba(40, 120, 231, 0.06) 50%, transparent 75%)',
        }}
      />

      {/* Lower Center-Left Electric Blue + Turquoise Balance */}
      <div
        className="absolute -bottom-36 left-1/4 h-[480px] w-[620px] rounded-full blur-[130px] transition-opacity duration-500"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(0, 217, 160, 0.09) 0%, rgba(22, 139, 255, 0.11) 42%, transparent 74%)'
            : 'radial-gradient(circle, rgba(5, 155, 120, 0.07) 0%, rgba(40, 120, 231, 0.06) 45%, transparent 74%)',
        }}
      />
    </div>
  );
}
