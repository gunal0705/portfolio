import { useEffect, useRef, useState } from 'react';
import { Bot, Send, X, Sparkles, Database, Zap } from 'lucide-react';
import { queryResumeRAG, type AIPersonaMode, type RAGQueryResult } from '../data/resumeData';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  ragMeta?: RAGQueryResult;
}

interface AIRagAssistantProps {
  open: boolean;
  onClose: () => void;
  initialPrompt?: string | null;
}

const SUGGESTED_QUESTIONS = [
  'What is Gunal’s primary role and core tech stack?',
  'Explain his NL2SQL Chat Board with LangGraph and SQLGlot.',
  'How did he speed up SaaS tenant onboarding from 1 min to 10s?',
  'Tell me about his Medeil Plus Cloud DICOM & CDSS work.',
];

const PERSONA_MODES: AIPersonaMode[] = ['Recruiter Brief', 'AI Architect', 'Full Stack Deep-Dive'];

export function AIRagAssistant({ open, onClose, initialPrompt }: AIRagAssistantProps) {
  const [mode, setMode] = useState<AIPersonaMode>('AI Architect');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: "Hi! I'm Gunal's Resume RAG Copilot. Every answer is retrieved directly from Gunal G's verified portfolio and resume profile. Ask me about his Java Full Stack experience, Tutor AI, NL2SQL, Edumaat SaaS, or Medeil Healthcare projects!",
    },
  ]);
  const listRef = useRef<HTMLDivElement | null>(null);

  const sendQuery = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = { id: `u-${Date.now()}`, role: 'user', text: trimmed };
    const result = queryResumeRAG(trimmed, mode);
    const botMsg: ChatMessage = {
      id: `a-${Date.now() + 1}`,
      role: 'assistant',
      text: result.answer,
      ragMeta: result,
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  useEffect(() => {
    if (open && initialPrompt) {
      sendQuery(initialPrompt);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPrompt, open]);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-end bg-[#101B35]/45 p-3 backdrop-blur-sm sm:p-6 dark:bg-[#05091B]/75">
      <div className="glass-panel flex h-[86vh] max-h-[720px] w-full max-w-xl flex-col overflow-hidden rounded-3xl border border-[#2878E7]/35 shadow-2xl dark:border-[#00E5FF]/35">
        {/* Header */}
        <div className="border-b border-[#DCE5F2] bg-[#F8FAFF]/90 px-5 py-4 dark:border-[rgba(115,155,220,0.20)] dark:bg-[#080F25]/90">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#009FBD]/40 bg-gradient-to-br from-[#009FBD]/15 to-[#8050D8]/15 dark:border-[#00E5FF]/40 dark:from-[#00E5FF]/20 dark:to-[#963CFF]/20">
                <Bot className="h-5 w-5 text-[#009FBD] dark:text-[#00E5FF]" />
              </div>
              <div>
                <h3 className="font-display text-sm font-bold text-[#101B35] dark:text-[#F5F7FF]">
                  Gunal G · Resume RAG Copilot
                </h3>
                <p className="font-mono text-[11px] text-[#059B78] dark:text-[#00D9A0]">
                  Zero-Hallucination Grounded Retrieval
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[#DCE5F2] p-1.5 text-[#64748B] hover:bg-[#EDF2FA] hover:text-[#101B35] dark:border-[rgba(115,155,220,0.20)] dark:text-[#8292AF] dark:hover:bg-[#111D39] dark:hover:text-[#F5F7FF] cursor-pointer"
              aria-label="Close AI assistant"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Persona Mode Switcher */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {PERSONA_MODES.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`rounded-lg px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                  mode === m
                    ? 'border border-[#009FBD]/45 bg-[#009FBD]/12 text-[#009FBD] dark:border-[#00E5FF]/45 dark:bg-[#00E5FF]/18 dark:text-[#00E5FF]'
                    : 'border border-transparent bg-[#EDF2FA] text-[#475569] hover:text-[#101B35] dark:bg-[#111D39] dark:text-[#8292AF] dark:hover:text-[#F5F7FF]'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {/* Messages */}
        <div ref={listRef} className="flex-1 space-y-4 overflow-y-auto p-5">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
              <div
                className={`max-w-[90%] rounded-2xl px-4 py-3 text-xs leading-relaxed md:text-sm ${
                  msg.role === 'user'
                    ? 'border border-[#2878E7]/35 bg-gradient-to-br from-[#009FBD]/12 to-[#8050D8]/12 text-[#101B35] dark:border-[#00E5FF]/35 dark:from-[#00E5FF]/20 dark:to-[#963CFF]/20 dark:text-[#F5F7FF]'
                    : 'border border-[#DCE5F2] bg-white text-[#475569] dark:border-[rgba(115,155,220,0.20)] dark:bg-[#111D39]/90 dark:text-[#B5C1DA]'
                }`}
              >
                {msg.text}
              </div>

              {msg.ragMeta && (
                <div className="mt-2 w-full max-w-[92%] rounded-xl border border-[#DCE5F2] bg-[#F8FAFF] p-2.5 dark:border-[rgba(115,155,220,0.20)] dark:bg-[#080F25]/90">
                  <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] text-[#64748B] dark:text-[#8292AF]">
                    <span className="inline-flex items-center gap-1 text-[#009FBD] dark:text-[#00E5FF]">
                      <Database className="h-3 w-3" /> {msg.ragMeta.pipelineTag}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#059B78] dark:text-[#00D9A0]">
                      <Zap className="h-3 w-3" /> {msg.ragMeta.latencyMs} ms
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {msg.ragMeta.chunks.map((c) => (
                      <span
                        key={c.id}
                        className="rounded-md border border-[#DCE5F2] bg-white px-2 py-0.5 font-mono text-[10px] text-[#475569] dark:border-[rgba(115,155,220,0.20)] dark:bg-[#0C1630] dark:text-[#B5C1DA]"
                      >
                        {c.source} · <span className="text-[#009FBD] dark:text-[#00E5FF]">{c.score}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Quick Prompts + Input */}
        <div className="border-t border-[#DCE5F2] bg-[#F8FAFF]/90 p-4 dark:border-[rgba(115,155,220,0.20)] dark:bg-[#080F25]/90">
          <div className="mb-2.5 flex gap-1.5 overflow-x-auto pb-1">
            {SUGGESTED_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendQuery(q)}
                className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#DCE5F2] bg-white px-3 py-1 text-[11px] text-[#475569] hover:border-[#2878E7]/45 hover:text-[#2878E7] dark:border-[rgba(115,155,220,0.20)] dark:bg-[#111D39] dark:text-[#B5C1DA] dark:hover:border-[#00E5FF]/45 dark:hover:text-[#00E5FF] cursor-pointer"
              >
                <Sparkles className="h-3 w-3 text-[#009FBD] dark:text-[#00E5FF]" />
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendQuery(input);
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Tutor AI, NL2SQL, Spring Boot, or DICOM..."
              className="flex-1 rounded-xl border border-[#DCE5F2] bg-white px-3.5 py-2.5 text-xs text-[#101B35] placeholder-[#64748B] outline-none focus:border-[#2878E7]/60 dark:border-[rgba(115,155,220,0.25)] dark:bg-[#0C1630] dark:text-[#F5F7FF] dark:placeholder-[#8292AF] dark:focus:border-[#00E5FF]/60 md:text-sm"
            />
            <button
              type="submit"
              className="btn-primary-gradient inline-flex items-center justify-center rounded-xl p-2.5 cursor-pointer"
              aria-label="Send question"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
