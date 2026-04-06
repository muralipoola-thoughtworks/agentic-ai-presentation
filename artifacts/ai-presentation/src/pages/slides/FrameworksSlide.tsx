const base = import.meta.env.BASE_URL;
const isAllSlides = typeof window !== "undefined" && window.location.pathname.endsWith("/allslides");

export default function FrameworksSlide() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg">
      <img
        src={`${base}frameworks-bg.png`}
        crossOrigin="anonymous"
        className="absolute inset-0 w-full h-full object-cover opacity-15"
        alt="AI frameworks visualization"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/95 to-bg/80" />
      <div className="absolute top-[3vh] left-[4vw] z-20">
        <div className={`rounded-lg border border-primary/20 bg-surface/60 backdrop-blur-sm px-[1.5vw] py-[1.2vh] ${isAllSlides ? "" : "animate-pulse"}`} style={isAllSlides ? {} : { animationDuration: "3s" }}>
          <img
            src={`${base}thoughtworks-logo-white.svg`}
            crossOrigin="anonymous"
            className="h-[3vh] w-auto opacity-90"
            alt="Thoughtworks"
          />
          <p className="font-mono text-[0.85vw] tracking-[0.12em] text-primary/70 mt-[0.6vh] uppercase">
            Design Engineering AI
          </p>
        </div>
      </div>
      <div className="relative flex h-full flex-col px-[7vw] py-[7vh]">
        <div className="flex items-center gap-[0.8vw] mb-[1.5vh] mt-[4vh]">
          <div className="h-[0.4vh] w-[2vw] bg-primary" />
          <span className="font-mono text-[1.1vw] tracking-[0.15em] text-primary/80 uppercase">15 / Frameworks</span>
        </div>
        <h2 className="font-display text-[3.5vw] font-bold tracking-tight text-white leading-[1.05]">
          Agentic AI Frameworks
        </h2>
        <p className="mt-[1vh] max-w-[50vw] font-body text-[1.5vw] text-text/60">
          High-level overview of popular frameworks and their ideal use cases
        </p>
        <div className="mt-[3vh] grid grid-cols-2 gap-x-[2vw] gap-y-[2vh] flex-1">
          <div className="rounded-xl border border-white/8 bg-surface/70 p-[1.8vw] backdrop-blur-sm flex flex-col transition-all hover:border-white/20 hover:bg-white/[0.05] hover:shadow-[0_0_15px_rgba(255,255,255,0.06)]">
            <div className="flex items-center justify-between mb-[1.2vh]">
              <h3 className="font-display text-[1.5vw] font-bold text-primary">LangChain / LangGraph</h3>
              <span className="font-mono text-[0.8vw] text-primary/40 bg-primary/8 px-[0.5vw] py-[0.2vh] rounded">Python / JS</span>
            </div>
            <p className="font-body text-[1.1vw] text-text/55 leading-relaxed">Chain-based orchestration with built-in tool calling, retrieval, and multi-agent graph flows</p>
            <div className="mt-auto pt-[1vh]">
              <span className="font-mono text-[0.9vw] text-muted/50">RAG, chatbots, multi-step workflows</span>
            </div>
          </div>
          <div className="rounded-xl border border-white/8 bg-surface/70 p-[1.8vw] backdrop-blur-sm flex flex-col transition-all hover:border-white/20 hover:bg-white/[0.05] hover:shadow-[0_0_15px_rgba(255,255,255,0.06)]">
            <div className="flex items-center justify-between mb-[1.2vh]">
              <h3 className="font-display text-[1.5vw] font-bold text-green">CrewAI</h3>
              <span className="font-mono text-[0.8vw] text-green/40 bg-green/8 px-[0.5vw] py-[0.2vh] rounded">Python</span>
            </div>
            <p className="font-body text-[1.1vw] text-text/55 leading-relaxed">Role-based multi-agent framework where agents collaborate with defined roles, goals, and backstories</p>
            <div className="mt-auto pt-[1vh]">
              <span className="font-mono text-[0.9vw] text-muted/50">Research teams, content pipelines</span>
            </div>
          </div>
          <div className="rounded-xl border border-white/8 bg-surface/70 p-[1.8vw] backdrop-blur-sm flex flex-col transition-all hover:border-white/20 hover:bg-white/[0.05] hover:shadow-[0_0_15px_rgba(255,255,255,0.06)]">
            <div className="flex items-center justify-between mb-[1.2vh]">
              <h3 className="font-display text-[1.5vw] font-bold text-accent">AutoGen (Microsoft)</h3>
              <span className="font-mono text-[0.8vw] text-accent/40 bg-accent/8 px-[0.5vw] py-[0.2vh] rounded">Python</span>
            </div>
            <p className="font-body text-[1.1vw] text-text/55 leading-relaxed">Conversational multi-agent framework with human-in-the-loop support and code execution agents</p>
            <div className="mt-auto pt-[1vh]">
              <span className="font-mono text-[0.9vw] text-muted/50">Complex problem solving, dev tasks</span>
            </div>
          </div>
          <div className="rounded-xl border border-white/8 bg-surface/70 p-[1.8vw] backdrop-blur-sm flex flex-col transition-all hover:border-white/20 hover:bg-white/[0.05] hover:shadow-[0_0_15px_rgba(255,255,255,0.06)]">
            <div className="flex items-center justify-between mb-[1.2vh]">
              <h3 className="font-display text-[1.5vw] font-bold text-cyan">MCP (Anthropic)</h3>
              <span className="font-mono text-[0.8vw] text-cyan/40 bg-cyan/8 px-[0.5vw] py-[0.2vh] rounded">Protocol</span>
            </div>
            <p className="font-body text-[1.1vw] text-text/55 leading-relaxed">Model Context Protocol -- a standardized way to connect AI agents with tools, data sources, and APIs</p>
            <div className="mt-auto pt-[1vh]">
              <span className="font-mono text-[0.9vw] text-muted/50">Tool integration, interoperability</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
