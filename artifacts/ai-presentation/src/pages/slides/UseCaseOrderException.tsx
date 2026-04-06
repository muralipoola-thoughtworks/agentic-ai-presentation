const base = import.meta.env.BASE_URL;
const isAllSlides = typeof window !== "undefined" && window.location.pathname.endsWith("/allslides");

const agents = [
  { name: "Detection Agent", desc: "Identifies problematic orders", icon: "M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z", color: "#f2617a" },
  { name: "Diagnosis Agent", desc: "Finds root cause of the issue", icon: "M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5", color: "#06b6d4" },
  { name: "Decision Agent", desc: "Chooses best action: reschedule, refund, or re-route", icon: "M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z", color: "#10b981" },
  { name: "Communication Agent", desc: "Informs customer with context-aware messaging", icon: "M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z", color: "#7c3aed" },
];

const metrics = [
  { label: "Manual Intervention", value: "40–60%", direction: "down", color: "#10b981" },
  { label: "Resolution Time", value: "Hours → Min", direction: "down", color: "#06b6d4" },
  { label: "Customer Satisfaction", value: "NPS ↑", direction: "up", color: "#7c3aed" },
];

export default function UseCaseOrderException() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg">
      <div className="absolute inset-0 opacity-12 [background:radial-gradient(circle_at_25%_35%,rgba(242,97,122,0.3),transparent_50%),radial-gradient(circle_at_75%_65%,rgba(6,182,212,0.2),transparent_45%)]" />

      <div className="absolute top-[3vh] left-[4vw] z-20">
        <div className={`rounded-lg border border-primary/20 bg-surface/60 backdrop-blur-sm px-[1.5vw] py-[1.2vh] ${isAllSlides ? "" : "animate-pulse"}`} style={isAllSlides ? {} : { animationDuration: "3s" }}>
          <img src={`${base}thoughtworks-logo-white.svg`} crossOrigin="anonymous" className="h-[3vh] w-auto opacity-90" alt="Thoughtworks" />
          <p className="font-mono text-[0.85vw] tracking-[0.12em] text-primary/70 mt-[0.6vh] uppercase">Design Engineering AI</p>
        </div>
      </div>

      <div className="relative flex h-full flex-col px-[6vw] pt-[3vh] pb-[3vh]">
        <div className="flex items-center gap-[0.8vw] mb-[1vh] mt-[1vh] ml-[18vw]">
          <div className="h-[0.4vh] w-[2vw] bg-accent" />
          <span className="font-mono text-[1.1vw] tracking-[0.15em] text-accent/80 uppercase">16 / Use Cases</span>
        </div>
        <h2 className="font-display text-[2.8vw] font-bold tracking-tight text-white leading-[1.05] ml-[18vw]">
          Intelligent Order Exception Resolution
        </h2>
        <div className="flex items-center gap-[0.8vw] mt-[0.5vh] ml-[18vw]">
          <span className="font-mono text-[0.9vw] text-accent/50 bg-accent/8 px-[0.6vw] py-[0.3vh] rounded">Agentic AI</span>
        </div>

        <div className="mt-[3vh] grid grid-cols-[1fr_1.2fr] gap-[3vw] flex-1">
          <div className="flex flex-col gap-[2vh]">
            <div className="rounded-xl border border-[#f2617a]/15 bg-[#f2617a]/5 p-[1.5vw] transition-all hover:border-[#f2617a]/30 hover:bg-[#f2617a]/8 hover:shadow-[0_0_15px_rgba(242,97,122,0.15)]">
              <div className="flex items-center gap-[0.5vw] mb-[1vh]">
                <svg className="w-[1vw] h-[1vw] text-[#f2617a]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                </svg>
                <span className="font-mono text-[0.85vw] text-[#f2617a]/80 uppercase tracking-wider">Problem</span>
              </div>
              <div className="space-y-[0.8vh]">
                <p className="font-body text-[1vw] text-text/65 leading-relaxed">10–20% of orders face issues (delay, failed delivery, stock mismatch)</p>
                <p className="font-body text-[1vw] text-text/65 leading-relaxed">Heavy reliance on manual ops teams → slow resolution</p>
              </div>
            </div>

            <div className="rounded-xl border border-green/15 bg-green/5 p-[1.5vw]">
              <div className="flex items-center gap-[0.5vw] mb-[1.2vh]">
                <svg className="w-[1vw] h-[1vw] text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
                </svg>
                <span className="font-mono text-[0.85vw] text-green/80 uppercase tracking-wider">Business Value</span>
              </div>
              <div className="flex gap-[1vw]">
                {metrics.map((m, i) => (
                  <div key={i} className="flex-1 rounded-lg border border-white/6 bg-white/[0.02] p-[0.8vw] text-center transition-all hover:border-white/15 hover:shadow-[0_0_15px_rgba(255,255,255,0.06)]">
                    <p className="font-mono text-[1.2vw] font-bold" style={{ color: m.color }}>{m.value}</p>
                    <p className="font-body text-[0.7vw] text-text/40 mt-[0.3vh]">{m.direction === "down" ? "⬇" : "⬆"} {m.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-[1.2vh]">
            <span className="font-mono text-[0.85vw] text-primary/60 uppercase tracking-wider mb-[0.5vh]">Multi-Agent Pipeline</span>
            {agents.map((agent, i) => (
              <div key={i} className="flex items-center gap-[1vw]">
                {i > 0 && (
                  <div className="absolute ml-[1.1vw] -mt-[3.5vh] h-[1.5vh] w-[0.15vw]" style={{ background: `${agents[i-1].color}30` }} />
                )}
                <div className="relative rounded-xl border p-[1.2vw] flex items-center gap-[1vw] flex-1 backdrop-blur-sm transition-all hover:shadow-[0_0_15px_rgba(255,255,255,0.06)]"
                  style={{ borderColor: `${agent.color}20`, background: `${agent.color}06` }}
                >
                  <div className="w-[2.8vw] h-[2.8vw] rounded-xl flex items-center justify-center shrink-0" style={{ background: `${agent.color}15` }}>
                    <svg className="w-[1.3vw] h-[1.3vw]" style={{ color: agent.color }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d={agent.icon} />
                    </svg>
                  </div>
                  <div>
                    <p className="font-display text-[1.1vw] font-bold" style={{ color: agent.color }}>{agent.name}</p>
                    <p className="font-body text-[0.85vw] text-text/50 leading-snug">{agent.desc}</p>
                  </div>
                  <div className="ml-auto font-mono text-[0.7vw] opacity-30" style={{ color: agent.color }}>{String(i + 1).padStart(2, "0")}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
