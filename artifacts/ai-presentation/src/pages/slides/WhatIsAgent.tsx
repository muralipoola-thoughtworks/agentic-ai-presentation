const base = import.meta.env.BASE_URL;
const isAllSlides = typeof window !== "undefined" && window.location.pathname.endsWith("/allslides");

const a = (delay: string, dur: string) =>
  isAllSlides ? { opacity: 1 } : { animationDelay: delay, animationDuration: dur };
const cls = (name: string) => (isAllSlides ? "" : name);

const exampleSteps = [
  { step: '"Book me a flight"', label: "User request", color: "#06b6d4" },
  { step: "Calls flight search API", label: "Tool use", color: "#10b981" },
  { step: "Returns flight options", label: "Response", color: "#f2617a" },
  { step: "Books based on user choice", label: "Action", color: "#10b981" },
];

export default function WhatIsAgent() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg">
      <div className="absolute inset-0 opacity-15 [background:radial-gradient(circle_at_40%_35%,rgba(6,182,212,0.3),transparent_50%),radial-gradient(circle_at_65%_70%,rgba(16,185,129,0.2),transparent_45%)]" />

      <div className="absolute top-[3vh] left-[4vw] z-20">
        <div className={`rounded-lg border border-primary/20 bg-surface/60 backdrop-blur-sm px-[1.5vw] py-[1.2vh] ${isAllSlides ? "" : "animate-pulse"}`} style={isAllSlides ? {} : { animationDuration: "3s" }}>
          <img src={`${base}thoughtworks-logo-white.svg`} crossOrigin="anonymous" className="h-[3vh] w-auto opacity-90" alt="Thoughtworks" />
          <p className="font-mono text-[0.85vw] tracking-[0.12em] text-primary/70 mt-[0.6vh] uppercase">Design Engineering AI</p>
        </div>
      </div>

      <div className="relative flex h-full flex-col items-center justify-center px-[6vw]">
        <div className="w-full max-w-[78vw]">
          <div className={`text-center mb-[2vh] ${cls("animate-[agFadeIn_0.6s_ease-out_both]")}`} style={a("0.2s", "0.6s")}>
            <div className="flex items-center justify-center gap-[0.8vw] mb-[1vh]">
              <div className="h-[0.4vh] w-[2vw] bg-primary" />
              <span className="font-mono text-[0.9vw] tracking-[0.15em] text-primary/80 uppercase">09 / Agents</span>
              <div className="h-[0.4vh] w-[2vw] bg-primary" />
            </div>
            <h2 className="font-display text-[3vw] font-bold tracking-tight text-white leading-[1.1]">
              What is an Agent?
            </h2>
          </div>

          <div className={`flex items-center justify-center gap-[2vw] my-[4vh] ${cls("animate-[agScaleIn_0.6s_ease-out_both]")}`} style={a("0.5s", "0.6s")}>
            <div className="flex flex-col items-center gap-[0.8vh]">
              <div className="w-[10vw] h-[10vw] rounded-2xl border-2 border-[#f2617a]/30 bg-[#f2617a]/8 backdrop-blur-sm flex flex-col items-center justify-center gap-[0.6vh] transition-all hover:border-[#f2617a]/50 hover:bg-[#f2617a]/12 hover:shadow-[0_0_15px_rgba(242,97,122,0.25)]">
                <svg className="w-[3vw] h-[3vw] text-[#f2617a]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                </svg>
                <span className="font-display text-[1.6vw] font-bold text-[#f2617a]">LLM</span>
              </div>
              <span className="font-mono text-[0.7vw] text-[#f2617a]/50">Language Model</span>
            </div>

            <div className={`flex items-center ${cls("animate-[agFadeIn_0.4s_ease-out_both]")}`} style={a("1s", "0.4s")}>
              <span className="font-display text-[3.5vw] font-bold text-white/50">+</span>
            </div>

            <div className="flex flex-col items-center gap-[0.8vh]">
              <div className="w-[10vw] h-[10vw] rounded-2xl border-2 border-[#10b981]/30 bg-[#10b981]/8 backdrop-blur-sm flex flex-col items-center justify-center gap-[0.6vh] transition-all hover:border-[#10b981]/50 hover:bg-[#10b981]/12 hover:shadow-[0_0_15px_rgba(16,185,129,0.25)]">
                <svg className="w-[3vw] h-[3vw] text-[#10b981]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l5.653-4.655m5.127-4.585a2.548 2.548 0 013.586 3.586l-7.18 7.18a2.548 2.548 0 01-3.586 0l-.799-.8a2.548 2.548 0 010-3.586l7.18-7.18z" />
                </svg>
                <span className="font-display text-[1.6vw] font-bold text-[#10b981]">Tools</span>
              </div>
              <span className="font-mono text-[0.7vw] text-[#10b981]/50">APIs, Search, Code</span>
            </div>

            <div className={`flex items-center ${cls("animate-[agFadeIn_0.4s_ease-out_both]")}`} style={a("1.2s", "0.4s")}>
              <span className="font-display text-[3.5vw] font-bold text-white/50">=</span>
            </div>

            <div className="flex flex-col items-center gap-[0.8vh]">
              <div className="w-[10vw] h-[10vw] rounded-2xl border-2 border-[#06b6d4]/40 bg-[#06b6d4]/10 backdrop-blur-sm flex flex-col items-center justify-center gap-[0.6vh] shadow-[0_0_40px_rgba(6,182,212,0.15)] transition-all hover:border-[#06b6d4]/60 hover:bg-[#06b6d4]/15 hover:shadow-[0_0_15px_rgba(6,182,212,0.25)]">
                <svg className="w-[3vw] h-[3vw] text-[#06b6d4]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                </svg>
                <span className="font-display text-[1.6vw] font-bold text-[#06b6d4]">Agent</span>
              </div>
              <span className="font-mono text-[0.7vw] text-[#06b6d4]/50">Autonomous System</span>
            </div>
          </div>

          <div className={`rounded-2xl border border-white/8 bg-surface/40 backdrop-blur-sm p-[2vw] mt-[1vh] transition-all hover:border-white/20 hover:bg-white/[0.05] hover:shadow-[0_0_15px_rgba(255,255,255,0.06)] ${cls("animate-[agSlideUp_0.6s_ease-out_both]")}`} style={a("1.5s", "0.6s")}>
            <div className="flex items-center gap-[0.6vw] mb-[1.5vh]">
              <div className="w-[0.4vw] h-[2vh] bg-primary rounded-full" />
              <span className="font-mono text-[0.85vw] tracking-[0.12em] text-primary/70 uppercase">Example — Flight Booking Agent</span>
            </div>

            <div className="flex items-center gap-[1.2vw]">
              {exampleSteps.map((s, i) => (
                <div key={i} className="flex items-center gap-[1.2vw] flex-1">
                  <div
                    className={`flex-1 rounded-xl border px-[1vw] py-[1vh] flex items-center gap-[0.7vw] transition-all hover:border-white/20 hover:bg-white/[0.05] hover:shadow-[0_0_15px_rgba(255,255,255,0.06)] ${cls("animate-[agSlideRight_0.4s_ease-out_both]")}`}
                    style={{ borderColor: `${s.color}25`, background: `${s.color}08`, ...a(`${1.8 + i * 0.2}s`, "0.4s") }}
                  >
                    <div
                      className={`w-[2.2vw] h-[2.2vw] rounded-full flex items-center justify-center font-display font-bold text-[0.9vw] shrink-0 ${cls("animate-[agScaleIn_0.3s_ease-out_both]")}`}
                      style={{ background: `${s.color}20`, color: s.color, ...a(`${1.7 + i * 0.2}s`, "0.3s") }}
                    >
                      {i + 1}
                    </div>
                    <div className="flex flex-col">
                      <span className="font-display text-[0.85vw] font-semibold" style={{ color: `${s.color}cc` }}>{s.step}</span>
                      <span className="font-mono text-[0.6vw]" style={{ color: `${s.color}50` }}>{s.label}</span>
                    </div>
                  </div>
                  {i < exampleSteps.length - 1 && (
                    <svg className={`w-[1.2vw] h-[1.2vw] shrink-0 text-white/20 ${cls("animate-[agFadeIn_0.3s_ease-out_both]")}`} style={a(`${2 + i * 0.2}s`, "0.3s")} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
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
        @keyframes agFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes agSlideRight {
          from { opacity: 0; transform: translateX(-15px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes agSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes agScaleIn {
          from { opacity: 0; transform: scale(0.5); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}
