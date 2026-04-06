const base = import.meta.env.BASE_URL;
const isAllSlides = typeof window !== "undefined" && window.location.pathname.endsWith("/allslides");

const agents = [
  { name: "Inventory Agent", desc: "Selects best fulfillment node based on stock & proximity", icon: "M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z", color: "#06b6d4" },
  { name: "Routing Agent", desc: "Chooses optimal delivery path considering traffic & distance", icon: "M9 6.75V15m0-8.25a1.5 1.5 0 01-3 0V5.25A2.25 2.25 0 018.25 3h7.5A2.25 2.25 0 0118 5.25v5.25m0 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3-3.75V15m0 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0", color: "#10b981" },
  { name: "Logistics Agent", desc: "Assigns courier with capacity and schedule awareness", icon: "M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.149-.504 1.31-1.107l1.14-4.275A1.125 1.125 0 0020.978 12H16.5m-11.25 6V6.375m0 0c0-.621.504-1.125 1.125-1.125h12.75c.621 0 1.125.504 1.125 1.125v3.659M6 12h13.5", color: "#7c3aed" },
  { name: "Exception Agent", desc: "Handles failures dynamically with fallback strategies", icon: "M12 9v3.75m0-10.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z", color: "#f2617a" },
];

const metrics = [
  { label: "Logistics Cost", value: "10–20%", direction: "down", color: "#10b981" },
  { label: "Delivery Times", value: "Faster", direction: "up", color: "#06b6d4" },
  { label: "SLA Adherence", value: "Higher", direction: "up", color: "#7c3aed" },
];

export default function UseCaseFulfillment() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg">
      <div className="absolute inset-0 opacity-12 [background:radial-gradient(circle_at_60%_25%,rgba(124,58,237,0.3),transparent_50%),radial-gradient(circle_at_30%_75%,rgba(16,185,129,0.2),transparent_45%)]" />

      <div className="absolute top-[3vh] left-[4vw] z-20">
        <div className={`rounded-lg border border-primary/20 bg-surface/60 backdrop-blur-sm px-[1.5vw] py-[1.2vh] ${isAllSlides ? "" : "animate-pulse"}`} style={isAllSlides ? {} : { animationDuration: "3s" }}>
          <img src={`${base}thoughtworks-logo-white.svg`} crossOrigin="anonymous" className="h-[3vh] w-auto opacity-90" alt="Thoughtworks" />
          <p className="font-mono text-[0.85vw] tracking-[0.12em] text-primary/70 mt-[0.6vh] uppercase">Design Engineering AI</p>
        </div>
      </div>

      <div className="relative flex h-full flex-col px-[6vw] pt-[3vh] pb-[3vh]">
        <div className="flex items-center gap-[0.8vw] mb-[1vh] mt-[1vh] ml-[18vw]">
          <div className="h-[0.4vh] w-[2vw] bg-[#7c3aed]" />
          <span className="font-mono text-[1.1vw] tracking-[0.15em] text-[#7c3aed]/80 uppercase">18 / Use Cases</span>
        </div>
        <h2 className="font-display text-[2.8vw] font-bold tracking-tight text-white leading-[1.05] ml-[18vw]">
          Autonomous Fulfillment Orchestration
        </h2>
        <div className="flex items-center gap-[0.8vw] mt-[0.5vh] ml-[18vw]">
          <span className="font-mono text-[0.9vw] text-[#7c3aed]/50 bg-[#7c3aed]/8 px-[0.6vw] py-[0.3vh] rounded">Agentic AI</span>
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
                <p className="font-body text-[1vw] text-text/65 leading-relaxed">Order routing, warehouse selection, and logistics assignment are rule-based and inefficient</p>
                <p className="font-body text-[1vw] text-text/65 leading-relaxed">Doesn't adapt well to real-time conditions</p>
              </div>
            </div>

            <div className="rounded-xl border border-green/15 bg-green/5 p-[1.5vw]">
              <div className="flex items-center gap-[0.5vw] mb-[1vh]">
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
            <span className="font-mono text-[0.85vw] text-primary/60 uppercase tracking-wider mb-[0.5vh]">Coordinated Agent System</span>
            {agents.map((agent, i) => (
              <div key={i} className="rounded-xl border p-[1.2vw] flex items-center gap-[1vw] flex-1 backdrop-blur-sm transition-all hover:shadow-[0_0_15px_rgba(255,255,255,0.06)]"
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
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
