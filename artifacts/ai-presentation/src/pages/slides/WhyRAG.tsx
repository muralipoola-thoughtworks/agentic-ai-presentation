const base = import.meta.env.BASE_URL;
const isAllSlides = typeof window !== "undefined" && window.location.pathname.endsWith("/allslides");

const a = (delay: string, dur: string) =>
  isAllSlides ? { opacity: 1 } : { animationDelay: delay, animationDuration: dur };

const benefits = [
  {
    title: "Fixes Knowledge Cutoff",
    desc: "Uses real-time or updated data",
    color: "#06b6d4",
    icon: "M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    title: "Reduces Hallucinations",
    desc: "Answers are based on actual documents",
    color: "#10b981",
    icon: "M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z",
  },
  {
    title: "Improves Accuracy",
    desc: "Grounded in trusted sources",
    color: "#06b6d4",
    icon: "M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z",
  },
  {
    title: "No Need for Frequent Retraining",
    desc: "Just update the database instead of retraining the model",
    color: "#f2617a",
    icon: "M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 00-3.7-3.7 48.678 48.678 0 00-7.324 0 4.006 4.006 0 00-3.7 3.7c-.017.22-.032.441-.046.662M19.5 12l3-3m-3 3l-3-3m-12 3c0 1.232.046 2.453.138 3.662a4.006 4.006 0 003.7 3.7 48.656 48.656 0 007.324 0 4.006 4.006 0 003.7-3.7c.017-.22.032-.441.046-.662M4.5 12l3 3m-3-3l-3 3",
  },
  {
    title: "Domain-Specific Knowledge",
    desc: "Works well with specialized data sources",
    color: "#10b981",
    icon: "M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125",
    tags: ["Company documents", "Legal / medical knowledge bases", "Internal data"],
  },
];

export default function WhyRAG() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg">
      <div className="absolute inset-0 opacity-15 [background:radial-gradient(circle_at_25%_35%,rgba(6,182,212,0.3),transparent_55%),radial-gradient(circle_at_80%_70%,rgba(16,185,129,0.2),transparent_45%)]" />

      <div className="absolute top-[3vh] left-[4vw] z-20">
        <div className={`rounded-lg border border-primary/20 bg-surface/60 backdrop-blur-sm px-[1.5vw] py-[1.2vh] ${isAllSlides ? "" : "animate-pulse"}`} style={isAllSlides ? {} : { animationDuration: "3s" }}>
          <img src={`${base}thoughtworks-logo-white.svg`} crossOrigin="anonymous" className="h-[3vh] w-auto opacity-90" alt="Thoughtworks" />
          <p className="font-mono text-[0.85vw] tracking-[0.12em] text-primary/70 mt-[0.6vh] uppercase">Design Engineering AI</p>
        </div>
      </div>

      <div className="relative flex h-full">
        <div className="flex flex-col justify-center pl-[5vw] pr-[3vw] w-[30vw] shrink-0">
          <div className="flex items-center gap-[0.8vw] mb-[1.2vh]">
            <div className="h-[0.4vh] w-[2vw] bg-primary" />
            <span className="font-mono text-[0.9vw] tracking-[0.15em] text-primary/80 uppercase">08 / Benefits</span>
          </div>
          <h2 className={`font-display text-[2.6vw] font-bold tracking-tight text-white leading-[1.1] mb-[2vh] ${isAllSlides ? "" : "animate-[whyragFadeIn_0.8s_ease-out_both]"}`}>
            Why RAG<br />is Useful
          </h2>
          <p className={`text-[1vw] text-text/45 leading-relaxed mb-[3vh] ${isAllSlides ? "" : "animate-[whyragFadeIn_0.6s_ease-out_both]"}`} style={a("0.3s", "0.6s")}>
            RAG solves fundamental limitations of standalone LLMs by connecting them to external, up-to-date knowledge sources.
          </p>
          <div className={`rounded-lg border border-primary/15 bg-primary/5 p-[1vw] transition-all hover:border-primary/30 hover:bg-primary/[0.08] hover:shadow-[0_0_15px_rgba(6,182,212,0.2)] ${isAllSlides ? "" : "animate-[whyragFadeSlideUp_0.6s_ease-out_both]"}`} style={a("3s", "0.6s")}>
            <p className="font-mono text-[0.7vw] text-primary/40 uppercase tracking-wider mb-[0.4vh]">Bottom Line</p>
            <p className="text-[0.9vw] text-primary/70 italic leading-relaxed">
              "Keep your model. Update your data."
            </p>
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center pr-[4vw]">
          <div className="flex flex-col gap-[1.5vh] w-full max-w-[58vw]">
            {benefits.map((b, i) => (
              <div
                key={i}
                className={`rounded-xl border backdrop-blur-sm p-[1.2vw] flex items-start gap-[1.2vw] transition-all hover:border-white/20 hover:bg-white/[0.05] hover:shadow-[0_0_15px_rgba(255,255,255,0.06)] ${isAllSlides ? "" : "animate-[whyragFadeSlideRight_0.5s_ease-out_both]"}`}
                style={{
                  borderColor: `${b.color}25`,
                  background: `${b.color}06`,
                  ...a(`${0.4 + i * 0.35}s`, "0.5s"),
                }}
              >
                <div className="shrink-0 flex items-center gap-[0.6vw]">
                  <div
                    className="w-[2.6vw] h-[2.6vw] rounded-lg flex items-center justify-center"
                    style={{ background: `${b.color}18` }}
                  >
                    <svg className="w-[1.3vw] h-[1.3vw]" style={{ color: b.color }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d={b.icon} />
                    </svg>
                  </div>
                  <span className="text-[1.2vw]" style={{ color: b.color }}>✅</span>
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-display text-[1.05vw] font-bold mb-[0.3vh]" style={{ color: b.color }}>
                    {b.title}
                  </h3>
                  <p className="font-mono text-[0.75vw] text-text/40 leading-relaxed">{b.desc}</p>

                  {b.tags && (
                    <div className="flex flex-wrap gap-[0.4vw] mt-[0.8vh]">
                      {b.tags.map((tag, j) => (
                        <span
                          key={j}
                          className={`rounded-md border px-[0.6vw] py-[0.25vh] font-mono text-[0.6vw] ${isAllSlides ? "" : "animate-[whyragFadeIn_0.3s_ease-out_both]"}`}
                          style={{
                            borderColor: `${b.color}25`,
                            background: `${b.color}10`,
                            color: `${b.color}99`,
                            ...a(`${2.2 + j * 0.15}s`, "0.3s"),
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes whyragFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes whyragFadeSlideUp {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes whyragFadeSlideRight {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
