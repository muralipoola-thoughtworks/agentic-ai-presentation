const base = import.meta.env.BASE_URL;
const isAllSlides = typeof window !== "undefined" && window.location.pathname.endsWith("/allslides");

const features = [
  { label: "Price matching", desc: "Finds alternatives within budget", color: "#06b6d4" },
  { label: "Brand affinity", desc: "Respects user brand preferences", color: "#10b981" },
  { label: "Past behavior", desc: "Learns from purchase history", color: "#7c3aed" },
];

const metrics = [
  { label: "Revenue Recovery", value: "3–7%", direction: "up", color: "#10b981" },
  { label: "Conversion Rate", value: "↑ Stockouts", direction: "up", color: "#06b6d4" },
  { label: "Customer Retention", value: "Higher", direction: "up", color: "#7c3aed" },
];

export default function UseCaseCartRecovery() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg">
      <div className="absolute inset-0 opacity-12 [background:radial-gradient(circle_at_70%_30%,rgba(16,185,129,0.3),transparent_50%),radial-gradient(circle_at_30%_70%,rgba(6,182,212,0.2),transparent_45%)]" />

      <div className="absolute top-[3vh] left-[4vw] z-20">
        <div className={`rounded-lg border border-primary/20 bg-surface/60 backdrop-blur-sm px-[1.5vw] py-[1.2vh] ${isAllSlides ? "" : "animate-pulse"}`} style={isAllSlides ? {} : { animationDuration: "3s" }}>
          <img src={`${base}thoughtworks-logo-white.svg`} crossOrigin="anonymous" className="h-[3vh] w-auto opacity-90" alt="Thoughtworks" />
          <p className="font-mono text-[0.85vw] tracking-[0.12em] text-primary/70 mt-[0.6vh] uppercase">Design Engineering AI</p>
        </div>
      </div>

      <div className="relative flex h-full flex-col px-[6vw] pt-[3vh] pb-[3vh]">
        <div className="flex items-center gap-[0.8vw] mb-[1vh] mt-[1vh] ml-[18vw]">
          <div className="h-[0.4vh] w-[2vw] bg-green" />
          <span className="font-mono text-[1.1vw] tracking-[0.15em] text-green/80 uppercase">17 / Use Cases</span>
        </div>
        <h2 className="font-display text-[2.8vw] font-bold tracking-tight text-white leading-[1.05] ml-[18vw]">
          Smart Substitution & Cart Recovery
        </h2>
        <div className="flex items-center gap-[0.8vw] mt-[0.5vh] ml-[18vw]">
          <span className="font-mono text-[0.9vw] text-green/50 bg-green/8 px-[0.6vw] py-[0.3vh] rounded">GenAI</span>
        </div>

        <div className="mt-[3vh] grid grid-cols-2 gap-[3vw] flex-1">
          <div className="flex flex-col gap-[2vh]">
            <div className="rounded-xl border border-[#f2617a]/15 bg-[#f2617a]/5 p-[1.5vw] transition-all hover:border-[#f2617a]/30 hover:bg-[#f2617a]/8 hover:shadow-[0_0_15px_rgba(242,97,122,0.15)]">
              <div className="flex items-center gap-[0.5vw] mb-[1vh]">
                <svg className="w-[1vw] h-[1vw] text-[#f2617a]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                </svg>
                <span className="font-mono text-[0.85vw] text-[#f2617a]/80 uppercase tracking-wider">Problem</span>
              </div>
              <p className="font-body text-[1.05vw] text-text/65 leading-relaxed">Out-of-stock items lead to abandoned carts or canceled orders, causing lost revenue and poor customer experience</p>
            </div>

            <div className="rounded-xl border border-primary/15 bg-primary/5 p-[1.5vw] transition-all hover:border-primary/30 hover:bg-primary/8 hover:shadow-[0_0_15px_rgba(6,182,212,0.15)]">
              <div className="flex items-center gap-[0.5vw] mb-[1.2vh]">
                <svg className="w-[1vw] h-[1vw] text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                </svg>
                <span className="font-mono text-[0.85vw] text-primary/80 uppercase tracking-wider">Solution</span>
              </div>
              <p className="font-body text-[1vw] text-text/60 leading-relaxed mb-[1.5vh]">GenAI recommends intelligent substitutes with natural language explanations</p>

              <div className="rounded-lg border border-white/6 bg-white/[0.03] p-[1.2vw]">
                <p className="font-mono text-[0.7vw] text-text/30 mb-[0.8vh]">Example recommendation</p>
                <p className="font-body text-[0.95vw] text-green/70 italic leading-relaxed">"This item is similar, 5% cheaper, and highly rated by customers with similar preferences"</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-[2vh]">
            <div className="space-y-[1.2vh]">
              <span className="font-mono text-[0.85vw] text-primary/60 uppercase tracking-wider">Recommendation Signals</span>
              {features.map((f, i) => (
                <div key={i} className="rounded-xl border p-[1.3vw] flex items-center gap-[1vw] transition-all hover:shadow-[0_0_15px_rgba(255,255,255,0.06)]"
                  style={{ borderColor: `${f.color}20`, background: `${f.color}06` }}
                >
                  <div className="w-[2.5vw] h-[2.5vw] rounded-lg flex items-center justify-center shrink-0" style={{ background: `${f.color}15` }}>
                    <span className="font-mono text-[1vw] font-bold" style={{ color: f.color }}>{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <div>
                    <p className="font-display text-[1.05vw] font-bold" style={{ color: f.color }}>{f.label}</p>
                    <p className="font-body text-[0.85vw] text-text/45">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-green/15 bg-green/5 p-[1.5vw] mt-auto">
              <div className="flex items-center gap-[0.5vw] mb-[1vh]">
                <svg className="w-[1vw] h-[1vw] text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
                </svg>
                <span className="font-mono text-[0.85vw] text-green/80 uppercase tracking-wider">Business Value</span>
              </div>
              <div className="flex gap-[1vw]">
                {metrics.map((m, i) => (
                  <div key={i} className="flex-1 rounded-lg border border-white/6 bg-white/[0.02] p-[0.8vw] text-center transition-all hover:border-white/15 hover:shadow-[0_0_15px_rgba(255,255,255,0.06)]">
                    <p className="font-mono text-[1.1vw] font-bold" style={{ color: m.color }}>{m.value}</p>
                    <p className="font-body text-[0.7vw] text-text/40 mt-[0.3vh]">{m.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
