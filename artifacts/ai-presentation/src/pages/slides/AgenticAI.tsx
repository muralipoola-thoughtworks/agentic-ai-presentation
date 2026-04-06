const base = import.meta.env.BASE_URL;
const isAllSlides = typeof window !== "undefined" && window.location.pathname.endsWith("/allslides");

const a = (delay: string, dur: string) =>
  isAllSlides ? { opacity: 1 } : { animationDelay: delay, animationDuration: dur };
const cls = (name: string) => (isAllSlides ? "" : name);

const vacationSteps = [
  { step: "Find destination", color: "#06b6d4", icon: "M15 10.5a3 3 0 11-6 0 3 3 0 016 0z M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" },
  { step: "Book flights", color: "#10b981", icon: "M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" },
  { step: "Reserve hotel", color: "#f2617a", icon: "M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" },
  { step: "Create itinerary", color: "#06b6d4", icon: "M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z" },
];

export default function AgenticAI() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg">
      <div className="absolute inset-0 opacity-15 [background:radial-gradient(circle_at_40%_35%,rgba(6,182,212,0.3),transparent_50%),radial-gradient(circle_at_65%_70%,rgba(242,97,122,0.2),transparent_45%)]" />

      <div className="absolute top-[3vh] left-[4vw] z-20">
        <div className={`rounded-lg border border-primary/20 bg-surface/60 backdrop-blur-sm px-[1.5vw] py-[1.2vh] ${isAllSlides ? "" : "animate-pulse"}`} style={isAllSlides ? {} : { animationDuration: "3s" }}>
          <img src={`${base}thoughtworks-logo-white.svg`} crossOrigin="anonymous" className="h-[3vh] w-auto opacity-90" alt="Thoughtworks" />
          <p className="font-mono text-[0.85vw] tracking-[0.12em] text-primary/70 mt-[0.6vh] uppercase">Design Engineering AI</p>
        </div>
      </div>

      <div className="relative flex h-full flex-col items-center justify-center px-[6vw]">
        <div className="w-full max-w-[78vw]">
          <div className={`text-center mb-[2vh] ${cls("animate-[aaFadeIn_0.6s_ease-out_both]")}`} style={a("0.2s", "0.6s")}>
            <div className="flex items-center justify-center gap-[0.8vw] mb-[1vh]">
              <div className="h-[0.4vh] w-[2vw] bg-primary" />
              <span className="font-mono text-[0.9vw] tracking-[0.15em] text-primary/80 uppercase">10 / Agentic AI</span>
              <div className="h-[0.4vh] w-[2vw] bg-primary" />
            </div>
            <h2 className="font-display text-[3vw] font-bold tracking-tight text-white leading-[1.1]">
              What is Agentic AI?
            </h2>
          </div>

          <div className={`flex items-center justify-center gap-[1.5vw] my-[4vh] ${cls("animate-[aaScaleIn_0.6s_ease-out_both]")}`} style={a("0.5s", "0.6s")}>
            <div className="flex flex-col items-center gap-[0.8vh]">
              <div className="w-[9vw] h-[9vw] rounded-2xl border-2 border-[#06b6d4]/30 bg-[#06b6d4]/8 backdrop-blur-sm flex flex-col items-center justify-center gap-[0.5vh] transition-all hover:border-[#06b6d4]/50 hover:bg-[#06b6d4]/12 hover:shadow-[0_0_15px_rgba(6,182,212,0.25)]">
                <svg className="w-[2.5vw] h-[2.5vw] text-[#06b6d4]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                </svg>
                <span className="font-display text-[1.2vw] font-bold text-[#06b6d4] text-center leading-tight">Multiple<br/>Agents</span>
              </div>
              <span className="font-mono text-[0.65vw] text-[#06b6d4]/50">Working together</span>
            </div>

            <div className={`flex items-center ${cls("animate-[aaFadeIn_0.4s_ease-out_both]")}`} style={a("0.9s", "0.4s")}>
              <span className="font-display text-[3vw] font-bold text-white/50">+</span>
            </div>

            <div className="flex flex-col items-center gap-[0.8vh]">
              <div className="w-[9vw] h-[9vw] rounded-2xl border-2 border-[#10b981]/30 bg-[#10b981]/8 backdrop-blur-sm flex flex-col items-center justify-center gap-[0.5vh] transition-all hover:border-[#10b981]/50 hover:bg-[#10b981]/12 hover:shadow-[0_0_15px_rgba(16,185,129,0.25)]">
                <svg className="w-[2.5vw] h-[2.5vw] text-[#10b981]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 010 3.75H5.625a1.875 1.875 0 010-3.75z" />
                </svg>
                <span className="font-display text-[1.2vw] font-bold text-[#10b981] text-center leading-tight">Autonomous<br/>Workflows</span>
              </div>
              <span className="font-mono text-[0.65vw] text-[#10b981]/50">Self-directed steps</span>
            </div>

            <div className={`flex items-center ${cls("animate-[aaFadeIn_0.4s_ease-out_both]")}`} style={a("1.1s", "0.4s")}>
              <span className="font-display text-[3vw] font-bold text-white/50">+</span>
            </div>

            <div className="flex flex-col items-center gap-[0.8vh]">
              <div className="w-[9vw] h-[9vw] rounded-2xl border-2 border-[#f2617a]/30 bg-[#f2617a]/8 backdrop-blur-sm flex flex-col items-center justify-center gap-[0.5vh] transition-all hover:border-[#f2617a]/50 hover:bg-[#f2617a]/12 hover:shadow-[0_0_15px_rgba(242,97,122,0.25)]">
                <svg className="w-[2.5vw] h-[2.5vw] text-[#f2617a]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                </svg>
                <span className="font-display text-[1.2vw] font-bold text-[#f2617a] text-center leading-tight">Goal-driven<br/>Execution</span>
              </div>
              <span className="font-mono text-[0.65vw] text-[#f2617a]/50">Outcome-focused</span>
            </div>

            <div className={`flex items-center ${cls("animate-[aaFadeIn_0.4s_ease-out_both]")}`} style={a("1.3s", "0.4s")}>
              <span className="font-display text-[3vw] font-bold text-white/50">=</span>
            </div>

            <div className="flex flex-col items-center gap-[0.8vh]">
              <div className="w-[12vw] h-[9vw] rounded-2xl border-2 border-primary/40 bg-primary/10 backdrop-blur-sm flex flex-col items-center justify-center gap-[0.5vh] shadow-[0_0_40px_rgba(6,182,212,0.15)] transition-all hover:border-primary/60 hover:bg-primary/15 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)]">
                <span className="text-[2.5vw]">🤖</span>
                <span className="font-display text-[1.3vw] font-bold text-primary">Agentic AI</span>
              </div>
              <span className="font-mono text-[0.65vw] text-primary/50">Goal-driven systems</span>
            </div>
          </div>

          <div className={`rounded-2xl border border-white/8 bg-surface/40 backdrop-blur-sm p-[2vw] mt-[1vh] transition-all hover:border-white/20 hover:bg-white/[0.05] hover:shadow-[0_0_15px_rgba(255,255,255,0.06)] ${cls("animate-[aaSlideUp_0.6s_ease-out_both]")}`} style={a("1.6s", "0.6s")}>
            <div className="flex items-center gap-[0.6vw] mb-[1.5vh]">
              <div className="w-[0.4vw] h-[2vh] bg-primary rounded-full" />
              <span className="font-mono text-[0.85vw] tracking-[0.12em] text-primary/70 uppercase">Example — Vacation Planning System</span>
            </div>

            <div className="flex items-center gap-[1vw] mb-[1.5vh]">
              <div className={`rounded-lg border border-primary/20 bg-primary/5 px-[1vw] py-[0.6vh] ${cls("animate-[aaSlideRight_0.4s_ease-out_both]")}`} style={a("1.9s", "0.4s")}>
                <p className="font-display text-[1vw] font-bold text-white/90">
                  User: <span className="text-primary">"Plan my vacation"</span>
                </p>
              </div>
              <svg className={`w-[1.2vw] h-[1.2vw] text-white/20 shrink-0 ${cls("animate-[aaFadeIn_0.3s_ease-out_both]")}`} style={a("2.1s", "0.3s")} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
              <span className={`font-mono text-[0.8vw] text-text/40 ${cls("animate-[aaFadeIn_0.3s_ease-out_both]")}`} style={a("2.2s", "0.3s")}>Breaks into steps:</span>
            </div>

            <div className="flex items-center gap-[1.2vw]">
              {vacationSteps.map((s, i) => (
                <div key={i} className="flex items-center gap-[1.2vw] flex-1">
                  <div
                    className={`flex-1 rounded-xl border px-[1vw] py-[1vh] flex items-center gap-[0.7vw] transition-all hover:border-white/20 hover:bg-white/[0.05] hover:shadow-[0_0_15px_rgba(255,255,255,0.06)] ${cls("animate-[aaSlideRight_0.4s_ease-out_both]")}`}
                    style={{ borderColor: `${s.color}25`, background: `${s.color}08`, ...a(`${2.3 + i * 0.2}s`, "0.4s") }}
                  >
                    <div className="w-[2.2vw] h-[2.2vw] rounded-lg flex items-center justify-center shrink-0" style={{ background: `${s.color}15` }}>
                      <svg className="w-[1.1vw] h-[1.1vw]" style={{ color: s.color }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d={s.icon} />
                      </svg>
                    </div>
                    <span className="font-display text-[0.85vw] font-semibold" style={{ color: `${s.color}cc` }}>{s.step}</span>
                  </div>
                  {i < vacationSteps.length - 1 && (
                    <svg className={`w-[1vw] h-[1vw] shrink-0 text-white/20 ${cls("animate-[aaFadeIn_0.3s_ease-out_both]")}`} style={a(`${2.5 + i * 0.2}s`, "0.3s")} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                    </svg>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes aaFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes aaSlideRight {
          from { opacity: 0; transform: translateX(-15px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes aaSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes aaScaleIn {
          from { opacity: 0; transform: scale(0.5); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}
