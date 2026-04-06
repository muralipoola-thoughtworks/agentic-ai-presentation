const base = import.meta.env.BASE_URL;
const isAllSlides = typeof window !== "undefined" && window.location.pathname.endsWith("/allslides");

const a = (delay: string, dur: string) =>
  isAllSlides ? { opacity: 1 } : { animationDelay: delay, animationDuration: dur };
const cls = (name: string) => (isAllSlides ? "" : name);

const models = [
  {
    name: "DeepSeek Coder",
    sizes: "6.7B / 33B",
    desc: "Best-in-class for code generation & fixing. Understands complex context.",
    command: "ollama run deepseekv2",
    topPick: true,
    features: ["Fast Inference", "Private & Secure", "Ollama Compatible"],
    color: "#7c3aed",
  },
  {
    name: "Llama 3",
    sizes: "8B / 70B",
    desc: "Strong general reasoning, good at following instructions.",
    command: "ollama run llama3",
    topPick: false,
    features: ["Fast Inference", "Private & Secure", "Ollama Compatible"],
    color: "#06b6d4",
  },
  {
    name: "Mistral",
    sizes: "7B / 8x7B",
    desc: "Fast and efficient. Good balance of speed and accuracy.",
    command: "ollama run mistral",
    topPick: false,
    features: ["Fast Inference", "Private & Secure", "Ollama Compatible"],
    color: "#f2617a",
  },
];

const featureIcons: Record<string, string> = {
  "Fast Inference": "M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z",
  "Private & Secure": "M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z",
  "Ollama Compatible": "M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75",
};

export default function LocalModelsSlide() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg">
      <div className="absolute inset-0 opacity-10 [background:radial-gradient(circle_at_30%_35%,rgba(124,58,237,0.3),transparent_50%),radial-gradient(circle_at_70%_65%,rgba(6,182,212,0.2),transparent_45%)]" />

      <div className="absolute top-[3vh] left-[4vw] z-20">
        <div className={`rounded-lg border border-primary/20 bg-surface/60 backdrop-blur-sm px-[1.5vw] py-[1.2vh] ${isAllSlides ? "" : "animate-pulse"}`} style={isAllSlides ? {} : { animationDuration: "3s" }}>
          <img src={`${base}thoughtworks-logo-white.svg`} crossOrigin="anonymous" className="h-[3vh] w-auto opacity-90" alt="Thoughtworks" />
          <p className="font-mono text-[0.85vw] tracking-[0.12em] text-primary/70 mt-[0.6vh] uppercase">Design Engineering AI</p>
        </div>
      </div>

      <div className="relative flex h-full flex-col items-center justify-center px-[6vw]">
        <div className="w-full max-w-[78vw]">
          <div className={`text-center mb-[3.5vh] ${cls("animate-[lmFadeIn_0.6s_ease-out_both]")}`} style={a("0.2s", "0.6s")}>
            <div className="flex items-center justify-center gap-[0.8vw] mb-[1vh]">
              <div className="h-[0.4vh] w-[2vw] bg-[#7c3aed]" />
              <span className="font-mono text-[0.9vw] tracking-[0.15em] text-[#7c3aed]/80 uppercase">14 / Local Models</span>
              <div className="h-[0.4vh] w-[2vw] bg-[#7c3aed]" />
            </div>
            <h2 className="font-display text-[3.5vw] font-bold tracking-tight text-white leading-[1.1]">
              Recommended <span className="text-[#10b981]">Local Models</span>
            </h2>
          </div>

          <div className={`grid grid-cols-3 gap-[1.5vw] ${cls("animate-[lmSlideUp_0.6s_ease-out_both]")}`} style={a("0.5s", "0.6s")}>
            {models.map((m, i) => (
              <div
                key={i}
                className="rounded-2xl border border-white/8 bg-white/[0.03] backdrop-blur-sm p-[1.8vw] flex flex-col relative transition-all hover:border-white/20 hover:bg-white/[0.05] hover:shadow-[0_0_15px_rgba(255,255,255,0.06)]"
              >
                {m.topPick && (
                  <div className="absolute top-[-1.2vh] left-[1.2vw]">
                    <div className="inline-flex items-center gap-[0.3vw] rounded-full bg-[#10b981] px-[0.8vw] py-[0.3vh]">
                      <svg className="w-[0.7vw] h-[0.7vw] text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="font-mono text-[0.6vw] font-bold text-white uppercase tracking-wider">Top Pick</span>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-[0.8vw] mb-[1.5vh]">
                  <div className="w-[3vw] h-[3vw] rounded-xl flex items-center justify-center shrink-0" style={{ background: `${m.color}15` }}>
                    <svg className="w-[1.5vw] h-[1.5vw]" style={{ color: m.color }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-display text-[1.3vw] font-bold text-white">{m.name}</h3>
                    <div className="inline-flex items-center rounded bg-white/5 px-[0.5vw] py-[0.2vh] mt-[0.3vh]">
                      <span className="font-mono text-[0.6vw] text-text/40">{m.sizes}</span>
                    </div>
                  </div>
                </div>

                <p className="font-body text-[0.8vw] text-text/50 leading-relaxed mb-[1.5vh]">{m.desc}</p>

                <div className="space-y-[0.8vh] mb-[1.5vh] mt-auto">
                  {m.features.map((f, fi) => (
                    <div key={fi} className="flex items-center gap-[0.5vw]">
                      <svg className="w-[0.8vw] h-[0.8vw]" style={{ color: m.color }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d={featureIcons[f]} />
                      </svg>
                      <span className="font-body text-[0.75vw] text-text/60">{f}</span>
                    </div>
                  ))}
                </div>

                <div className="rounded-lg border border-white/8 bg-white/[0.03] px-[1vw] py-[0.6vh] transition-all hover:border-white/20 hover:bg-white/[0.05]">
                  <span className="font-mono text-[0.7vw] text-[#10b981]">$ {m.command}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes lmFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes lmSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
