const base = import.meta.env.BASE_URL;
const isAllSlides = typeof window !== "undefined" && window.location.pathname.endsWith("/allslides");

export default function ClosingSlide() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg">
      <div className="absolute inset-0 [background:radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.15),transparent_55%),radial-gradient(circle_at_20%_80%,rgba(16,185,129,0.1),transparent_40%),radial-gradient(circle_at_80%_20%,rgba(14,165,233,0.08),transparent_40%)]" />
      <div className="absolute top-[20vh] left-[50%] -translate-x-1/2 w-[40vw] h-[40vw] rounded-full border border-primary/5 opacity-40" />
      <div className="absolute top-[25vh] left-[50%] -translate-x-1/2 w-[30vw] h-[30vw] rounded-full border border-primary/8 opacity-30" />
      <div className="absolute top-[30vh] left-[50%] -translate-x-1/2 w-[20vw] h-[20vw] rounded-full border border-primary/10 opacity-20" />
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
      <div className="relative flex h-full flex-col items-center justify-center text-center px-[7vw]">
        <div className="flex items-center gap-[1vw] mb-[3vh]">
          <div className="h-[1px] w-[4vw] bg-primary/40" />
          <span className="font-mono text-[1.2vw] tracking-[0.2em] text-primary/60 uppercase">Thank You</span>
          <div className="h-[1px] w-[4vw] bg-primary/40" />
        </div>
        <h2 className="font-display text-[5vw] font-extrabold tracking-tight text-white leading-[1]">
          Questions?
        </h2>
        <p className="mt-[3vh] max-w-[40vw] font-body text-[1.8vw] text-text/60 leading-relaxed">
          Let's discuss, experiment, and build together
        </p>
        <div className="mt-[6vh] flex items-center gap-[3vw]">
          <div className="text-center">
            <p className="font-mono text-[1vw] text-primary/50 uppercase tracking-wider mb-[0.5vh]">Concepts</p>
            <p className="font-body text-[1.3vw] text-text/70">LLM, Gen AI, Agentic AI</p>
          </div>
          <div className="w-[1px] h-[4vh] bg-white/10" />
          <div className="text-center">
            <p className="font-mono text-[1vw] text-green/50 uppercase tracking-wider mb-[0.5vh]">Frameworks</p>
            <p className="font-body text-[1.3vw] text-text/70">LangChain, CrewAI, MCP</p>
          </div>
          <div className="w-[1px] h-[4vh] bg-white/10" />
          <div className="text-center">
            <p className="font-mono text-[1vw] text-cyan/50 uppercase tracking-wider mb-[0.5vh]">Hands-On</p>
            <p className="font-body text-[1.3vw] text-text/70">Agent POC with Tools</p>
          </div>
        </div>
        <div className="absolute bottom-[6vh] left-0 right-0 flex justify-center">
          <span className="font-body text-[1.2vw] text-muted/40">From Concepts to Code -- 2026</span>
        </div>
      </div>
    </div>
  );
}
