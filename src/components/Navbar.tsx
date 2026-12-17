import { useEffect, useState } from 'react';
import { Bot, FileText, Menu, Moon, Sparkles, Sun, X } from 'lucide-react';

interface NavbarProps {
  onOpenAI: () => void;
  onOpenResume: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'AI Lab', href: '#ai-lab' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onOpenAI, onOpenResume, theme, onToggleTheme }: NavbarProps) {
  const [scrollPct, setScrollPct] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setScrollPct(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-4">
      <div className="mx-auto max-w-6xl">
        <div className="glass-panel relative flex items-center justify-between rounded-2xl px-4 py-2.5 md:px-6">
          {/* Scroll Progress Hairline */}
          <div
            className="absolute bottom-0 left-3 right-3 h-[2px] overflow-hidden rounded-full bg-[#DCE5F2] dark:bg-[rgba(115,155,220,0.16)]"
            aria-hidden="true"
          >
            <div
              className="h-full bg-gradient-to-r from-[#009FBD] via-[#2878E7] to-[#8050D8] transition-all duration-150 dark:from-[#00E5FF] dark:via-[#168BFF] dark:to-[#963CFF]"
              style={{ width: `${scrollPct}%` }}
            />
          </div>

          <a href="#hero" className="flex items-center gap-2.5 text-[#101B35] dark:text-[#F5F7FF] no-underline">
            <span className="relative flex h-8 w-8 items-center justify-center rounded-xl border border-[#2878E7]/35 bg-gradient-to-br from-[#009FBD]/15 to-[#8050D8]/20 dark:border-[#00E5FF]/40 dark:from-[#00E5FF]/20 dark:to-[#963CFF]/25">
              <Sparkles className="h-4 w-4 text-[#009FBD] dark:text-[#00E5FF]" />
            </span>
            <div>
              <span className="font-display text-sm font-bold tracking-wider text-[#101B35] dark:text-[#F5F7FF]">
                GUNAL G
              </span>
              <span className="hidden sm:block font-mono text-[10px] text-[#009FBD] dark:text-[#00E5FF]/85">
                JAVA FULL STACK · APPLIED AI
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#475569] transition-colors hover:bg-[#2878E7]/10 hover:text-[#2878E7] dark:text-[#B5C1DA] dark:hover:bg-[#168BFF]/15 dark:hover:text-[#00E5FF]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#DCE5F2] bg-[#F8FAFF] px-2.5 py-1.5 text-xs font-medium text-[#101B35] transition-colors hover:border-[#2878E7]/45 dark:border-[rgba(115,155,220,0.25)] dark:bg-[#111D39] dark:text-[#F5F7FF] dark:hover:border-[#00E5FF]/45 cursor-pointer"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-[#FFB52E]" />
                  <span className="hidden xl:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-[#8050D8]" />
                  <span className="hidden xl:inline">Dark</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE5F2] bg-[#F8FAFF] px-3 py-1.5 text-xs font-semibold text-[#101B35] transition-all hover:border-[#8050D8]/50 hover:text-[#8050D8] dark:border-[rgba(115,155,220,0.25)] dark:bg-[#111D39] dark:text-[#B5C1DA] dark:hover:border-[#B66CFF]/50 dark:hover:text-[#F5F7FF] cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5 text-[#8050D8] dark:text-[#B66CFF]" />
              <span className="hidden sm:inline">Resume</span>
            </button>

            <button
              type="button"
              onClick={onOpenAI}
              className="inline-flex items-center gap-2 rounded-xl border border-[#009FBD]/40 bg-[#009FBD]/12 px-3.5 py-1.5 text-xs font-semibold text-[#009FBD] transition-all hover:bg-[#009FBD]/20 dark:border-[#00E5FF]/40 dark:bg-[#00E5FF]/15 dark:text-[#00E5FF] dark:hover:shadow-lg dark:hover:shadow-[#00E5FF]/20 cursor-pointer"
            >
              <Bot className="h-3.5 w-3.5 text-[#009FBD] dark:text-[#00E5FF]" />
              <span className="hidden sm:inline">Ask Gunal AI</span>
              <span className="sm:hidden">AI</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex lg:hidden items-center justify-center rounded-lg border border-[#DCE5F2] p-1.5 text-[#475569] hover:bg-[#EDF2FA] dark:border-[rgba(115,155,220,0.25)] dark:text-[#B5C1DA] dark:hover:bg-[#111D39] cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="glass-panel mt-2 flex flex-col gap-1 rounded-2xl p-3 lg:hidden">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-[#101B35] hover:bg-[#2878E7]/10 hover:text-[#2878E7] dark:text-[#F5F7FF] dark:hover:bg-[#168BFF]/15 dark:hover:text-[#00E5FF]"
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
