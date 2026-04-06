const base = import.meta.env.BASE_URL;
const isAllSlides = typeof window !== "undefined" && window.location.pathname.endsWith("/allslides");

const a = (delay: string, dur: string) =>
  isAllSlides ? { opacity: 1 } : { animationDelay: delay, animationDuration: dur };
const cls = (name: string) => (isAllSlides ? "" : name);

const cards = [
  {
    title: "Data Sovereignty",
    desc: "Your source code never leaves your machine. No API calls to cloud providers. Zero risk of IP leakage.",
    icon: "M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z",
    color: "#10b981",
  },
  {
    title: "Enterprise Ready",
    desc: "Compatible with strict compliance requirements (GDPR, SOC2). Self-hosted infrastructure.",
    icon: "M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75",
    color: "#7c3aed",
  },
  {
    title: "Cost Efficiency",
    desc: "No per-token costs. Run thousands of fix iterations without breaking the bank.",
    icon: "M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z",
    color: "#06b6d4",
  },
];

export default function SecurityPrivacySlide() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg">
      <div className="absolute inset-0 opacity-10 [background:radial-gradient(circle_at_35%_40%,rgba(16,185,129,0.3),transparent_50%),radial-gradient(circle_at_65%_65%,rgba(124,58,237,0.2),transparent_45%)]" />

      <div className="absolute top-[3vh] left-[4vw] z-20">
        <div className={`rounded-lg border border-primary/20 bg-surface/60 backdrop-blur-sm px-[1.5vw] py-[1.2vh] ${isAllSlides ? "" : "animate-pulse"}`} style={isAllSlides ? {} : { animationDuration: "3s" }}>
          <img src={`${base}thoughtworks-logo-white.svg`} crossOrigin="anonymous" className="h-[3vh] w-auto opacity-90" alt="Thoughtworks" />
          <p className="font-mono text-[0.85vw] tracking-[0.12em] text-primary/70 mt-[0.6vh] uppercase">Design Engineering AI</p>
        </div>
      </div>

      <div className="relative flex h-full flex-col items-center justify-center px-[6vw]">
        <div className="w-full max-w-[78vw]">
          <div className={`text-center mb-[3vh] ${cls("animate-[spFadeIn_0.6s_ease-out_both]")}`} style={a("0.2s", "0.6s")}>
            <div className="flex items-center justify-center gap-[0.8vw] mb-[1vh]">
              <div className="h-[0.4vh] w-[2vw] bg-[#10b981]" />
              <span className="font-mono text-[0.9vw] tracking-[0.15em] text-[#10b981]/80 uppercase">13 / Security</span>
              <div className="h-[0.4vh] w-[2vw] bg-[#10b981]" />
            </div>
            <div className="inline-flex items-center gap-[0.5vw] rounded-full border border-[#10b981]/30 bg-[#10b981]/10 px-[1.2vw] py-[0.5vh] mb-[1.5vh]">
              <svg className="w-[0.9vw] h-[0.9vw] text-[#10b981]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.288 15.038a5.25 5.25 0 017.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.53 18.22l-.53.53-.53-.53a.75.75 0 011.06 0z" />
              </svg>
              <span className="font-mono text-[0.75vw] tracking-[0.1em] text-[#10b981] uppercase">100% Offline Capable</span>
            </div>
            <h2 className="font-display text-[3.5vw] font-bold tracking-tight text-white leading-[1.1]">
              Security & <span className="text-[#10b981]">Privacy</span>
            </h2>
            <p className="font-body text-[1.1vw] text-text/40 mt-[0.5vh]">Why Local LLMs (Ollama) Matter</p>
          </div>

          <div className={`grid grid-cols-3 gap-[1.5vw] mb-[3vh] ${cls("animate-[spSlideUp_0.6s_ease-out_both]")}`} style={a("0.5s", "0.6s")}>
            {cards.map((c, i) => (
              <div
                key={i}
                className="rounded-2xl border border-white/8 bg-white/[0.03] backdrop-blur-sm p-[1.8vw] flex flex-col transition-all hover:border-white/20 hover:bg-white/[0.05] hover:shadow-[0_0_15px_rgba(255,255,255,0.06)]"
              >
                <div className="w-[3vw] h-[3vw] rounded-xl flex items-center justify-center mb-[1.5vh]" style={{ background: `${c.color}15` }}>
                  <svg className="w-[1.5vw] h-[1.5vw]" style={{ color: c.color }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d={c.icon} />
                  </svg>
                </div>
                <h3 className="font-display text-[1.3vw] font-bold text-white mb-[1vh]">{c.title}</h3>
                <p className="font-body text-[0.8vw] text-text/50 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>

          <div className={`flex justify-center ${cls("animate-[spSlideUp_0.6s_ease-out_both]")}`} style={a("0.9s", "0.6s")}>
            <div className="rounded-2xl border border-white/8 bg-white/[0.03] backdrop-blur-sm px-[3vw] py-[1.5vh] flex items-center gap-[2vw]">
              <div className="flex flex-col items-center gap-[0.5vh]">
                <div className="w-[3vw] h-[3vw] rounded-lg bg-white/5 flex items-center justify-center">
                  <svg className="w-[1.5vw] h-[1.5vw] text-text/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75" />
                  </svg>
                </div>
                <span className="font-mono text-[0.65vw] text-text/40 uppercase tracking-wider">MCP Server</span>
              </div>

              <div className="flex items-center gap-[0.3vw]">
                <div className="w-[0.4vw] h-[0.4vw] rounded-full bg-[#10b981]" />
                <div className="w-[6vw] h-[2px] bg-gradient-to-r from-[#10b981]/40 to-[#10b981]/40" />
                <div className="w-[0.4vw] h-[0.4vw] rounded-full bg-[#10b981]" />
              </div>

              <div className="flex flex-col items-center gap-[0.5vh]">
                <div className="w-[3vw] h-[3vw] rounded-lg bg-white/5 flex items-center justify-center">
                  <svg className="w-[1.5vw] h-[1.5vw] text-text/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75" />
                  </svg>
                </div>
                <span className="font-mono text-[0.65vw] text-text/40 uppercase tracking-wider">Ollama (Local)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes spSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
