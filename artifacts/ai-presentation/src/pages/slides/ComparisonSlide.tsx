const base = import.meta.env.BASE_URL;
const isAllSlides = typeof window !== "undefined" && window.location.pathname.endsWith("/allslides");

const a = (delay: string, dur: string) =>
  isAllSlides ? { opacity: 1 } : { animationDelay: delay, animationDuration: dur };
const cls = (name: string) => (isAllSlides ? "" : name);

type Level = "yes" | "no" | "limited" | "basic" | "advanced";

const capabilities: { name: string; icon: string; llm: Level; agent: Level; agentic: Level }[] = [
  { name: "Respond to prompts", icon: "M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.076-4.076a1.526 1.526 0 011.037-.443 48.2 48.2 0 005.887-.37c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z", llm: "yes", agent: "yes", agentic: "yes" },
  { name: "Use external tools", icon: "M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l5.653-4.655m5.127-4.585a2.548 2.548 0 013.586 3.586l-7.18 7.18a2.548 2.548 0 01-3.586 0l-.799-.8a2.548 2.548 0 010-3.586l7.18-7.18z", llm: "no", agent: "yes", agentic: "yes" },
  { name: "Remember context", icon: "M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75", llm: "no", agent: "limited", agentic: "advanced" },
  { name: "Plan tasks", icon: "M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z", llm: "no", agent: "basic", agentic: "advanced" },
  { name: "Multi-step execution", icon: "M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 010 3.75H5.625a1.875 1.875 0 010-3.75z", llm: "no", agent: "limited", agentic: "yes" },
  { name: "Multi-agent collaboration", icon: "M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z", llm: "no", agent: "no", agentic: "yes" },
];

const columns = [
  { label: "LLM", color: "#f2617a", tagline: "The engine" },
  { label: "Agent", color: "#10b981", tagline: "The worker" },
  { label: "Agentic AI", color: "#06b6d4", tagline: "The team" },
];

function Badge({ level, color }: { level: Level; color: string }) {
  if (level === "yes") {
    return (
      <div className="flex items-center justify-center gap-[0.4vw]">
        <div className="w-[1.6vw] h-[1.6vw] rounded-full flex items-center justify-center" style={{ background: `${color}20` }}>
          <svg className="w-[0.9vw] h-[0.9vw]" style={{ color }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        </div>
      </div>
    );
  }
  if (level === "no") {
    return (
      <div className="flex items-center justify-center">
        <div className="w-[1.6vw] h-[1.6vw] rounded-full flex items-center justify-center bg-white/5">
          <svg className="w-[0.8vw] h-[0.8vw] text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>
      </div>
    );
  }
  const map: Record<string, { text: string; opacity: string }> = {
    limited: { text: "Limited", opacity: "60" },
    basic: { text: "Basic", opacity: "60" },
    advanced: { text: "Advanced", opacity: "cc" },
  };
  const { text, opacity } = map[level];
  return (
    <div className="flex items-center justify-center">
      <span
        className="font-mono text-[0.75vw] font-semibold px-[0.6vw] py-[0.3vh] rounded-full"
        style={{ color: `${color}${opacity}`, background: `${color}12`, border: `1px solid ${color}20` }}
      >
        {text}
      </span>
    </div>
  );
}

export default function ComparisonSlide() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg">
      <div className="absolute inset-0 opacity-15 [background:radial-gradient(circle_at_30%_50%,rgba(242,97,122,0.2),transparent_45%),radial-gradient(circle_at_70%_50%,rgba(6,182,212,0.25),transparent_45%)]" />

      <div className="absolute top-[3vh] left-[4vw] z-20">
        <div className={`rounded-lg border border-primary/20 bg-surface/60 backdrop-blur-sm px-[1.5vw] py-[1.2vh] ${isAllSlides ? "" : "animate-pulse"}`} style={isAllSlides ? {} : { animationDuration: "3s" }}>
          <img src={`${base}thoughtworks-logo-white.svg`} crossOrigin="anonymous" className="h-[3vh] w-auto opacity-90" alt="Thoughtworks" />
          <p className="font-mono text-[0.85vw] tracking-[0.12em] text-primary/70 mt-[0.6vh] uppercase">Design Engineering AI</p>
        </div>
      </div>

      <div className="relative flex h-full flex-col items-center justify-center px-[6vw]">
        <div className="w-full max-w-[82vw]">
          <div className={`text-center mb-[3.5vh] ${cls("animate-[csFadeIn_0.6s_ease-out_both]")}`} style={a("0.2s", "0.6s")}>
            <div className="flex items-center justify-center gap-[0.8vw] mb-[1vh]">
              <div className="h-[0.4vh] w-[2vw] bg-primary" />
              <span className="font-mono text-[0.9vw] tracking-[0.15em] text-primary/80 uppercase">11 / Comparison</span>
              <div className="h-[0.4vh] w-[2vw] bg-primary" />
            </div>
            <h2 className="font-display text-[3vw] font-bold tracking-tight text-white leading-[1.1]">
              How Do They Compare?
            </h2>
            <p className="font-body text-[1.1vw] text-text/40 mt-[0.5vh]">From simple responses to autonomous collaboration</p>
          </div>

          <div className={`rounded-2xl border border-white/8 bg-surface/40 backdrop-blur-sm overflow-hidden ${cls("animate-[csFadeIn_0.6s_ease-out_both]")}`} style={a("0.5s", "0.6s")}>
            <div className="grid" style={{ gridTemplateColumns: "2.2fr 1fr 1fr 1fr" }}>
              <div className="px-[1.5vw] py-[1.5vh] border-b border-white/5" />
              {columns.map((col, i) => (
                <div
                  key={i}
                  className={`px-[1vw] py-[1.5vh] border-b text-center ${cls("animate-[csSlideDown_0.4s_ease-out_both]")}`}
                  style={{ borderColor: `${col.color}15`, ...a(`${0.7 + i * 0.15}s`, "0.4s") }}
                >
                  <div className="font-display text-[1.4vw] font-bold" style={{ color: col.color }}>{col.label}</div>
                  <div className="font-mono text-[0.7vw] mt-[0.3vh]" style={{ color: `${col.color}60` }}>{col.tagline}</div>
                </div>
              ))}
            </div>

            {capabilities.map((cap, i) => {
              const levels = [cap.llm, cap.agent, cap.agentic];
              const colors = columns.map(c => c.color);
              const isLast = i === capabilities.length - 1;
              return (
                <div
                  key={i}
                  className={`grid ${!isLast ? "border-b border-white/[0.04]" : ""} ${cls("animate-[csSlideRight_0.4s_ease-out_both]")} hover:bg-white/[0.02] hover:shadow-[0_0_10px_rgba(255,255,255,0.03)] transition-colors`}
                  style={{ gridTemplateColumns: "2.2fr 1fr 1fr 1fr", ...a(`${0.9 + i * 0.12}s`, "0.4s") }}
                >
                  <div className="px-[1.5vw] py-[1.3vh] flex items-center gap-[0.8vw]">
                    <div className="w-[2vw] h-[2vw] rounded-lg bg-white/[0.04] flex items-center justify-center shrink-0">
                      <svg className="w-[1vw] h-[1vw] text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d={cap.icon} />
                      </svg>
                    </div>
                    <span className="font-display text-[1vw] font-semibold text-white/70">{cap.name}</span>
                  </div>
                  {levels.map((level, j) => (
                    <div key={j} className="px-[1vw] py-[1.3vh] flex items-center justify-center">
                      <Badge level={level} color={colors[j]} />
                    </div>
                  ))}
                </div>
              );
            })}
          </div>

          <div className={`mt-[2.5vh] flex items-center justify-center gap-[3vw] ${cls("animate-[csFadeIn_0.5s_ease-out_both]")}`} style={a("2s", "0.5s")}>
            {columns.map((col, i) => (
              <div key={i} className="flex items-center gap-[0.5vw]">
                <div className="w-[0.6vw] h-[0.6vw] rounded-full" style={{ background: col.color }} />
                <span className="font-mono text-[0.8vw]" style={{ color: `${col.color}80` }}>{col.label}</span>
              </div>
            ))}
            <div className="h-[1.5vh] w-[1px] bg-white/10" />
            <svg className="w-[2.5vw] h-[0.4vh]" viewBox="0 0 100 4">
              <defs>
                <linearGradient id="cs-arrow" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#f2617a" stopOpacity="0.6" />
                  <stop offset="50%" stopColor="#10b981" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.8" />
                </linearGradient>
              </defs>
              <rect width="100" height="4" rx="2" fill="url(#cs-arrow)" />
            </svg>
            <span className="font-mono text-[0.75vw] text-text/30">Increasing autonomy →</span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes csFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes csSlideDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes csSlideRight {
          from { opacity: 0; transform: translateX(-12px); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
