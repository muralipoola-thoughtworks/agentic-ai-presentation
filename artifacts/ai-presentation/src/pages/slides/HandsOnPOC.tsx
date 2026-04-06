const base = import.meta.env.BASE_URL;
const isAllSlides = typeof window !== "undefined" && window.location.pathname.endsWith("/allslides");

export default function HandsOnPOC() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg">
      <div className="absolute inset-0 opacity-12 [background:radial-gradient(circle_at_30%_60%,rgba(16,185,129,0.5),transparent_50%),radial-gradient(circle_at_75%_30%,rgba(6,182,212,0.3),transparent_45%)]" />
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
          <div className="h-[0.4vh] w-[2vw] bg-green" />
          <span className="font-mono text-[1.1vw] tracking-[0.15em] text-green/80 uppercase">20 / Hands-On</span>
        </div>
        <h2 className="font-display text-[3.5vw] font-bold tracking-tight text-white leading-[1.05]">
          POC: Build a Simple Agent
        </h2>
        <p className="mt-[1vh] max-w-[55vw] font-body text-[1.5vw] text-text/60">
          A practical walkthrough building an AI agent with tool calling
        </p>
        <div className="mt-[3vh] flex gap-[2.5vw] flex-1">
          <div className="flex-1 flex flex-col gap-[1.5vh]">
            <div className="rounded-xl border border-green/15 bg-surface/70 p-[1.8vw] backdrop-blur-sm transition-all hover:border-green/30 hover:bg-green/[0.03] hover:shadow-[0_0_15px_rgba(16,185,129,0.2)]">
              <h3 className="font-display text-[1.4vw] font-semibold text-green mb-[1.5vh]">Use Case</h3>
              <p className="font-body text-[1.2vw] text-text/65 leading-relaxed">
                Build an agent that takes a user query, searches for relevant information, summarizes it, and returns a structured response
              </p>
            </div>
            <div className="rounded-xl border border-white/8 bg-surface/70 p-[1.8vw] backdrop-blur-sm flex-1 transition-all hover:border-white/20 hover:bg-white/[0.05] hover:shadow-[0_0_15px_rgba(255,255,255,0.06)]">
              <h3 className="font-display text-[1.4vw] font-semibold text-primary mb-[1.5vh]">Steps</h3>
              <div className="space-y-[1.2vh]">
                <div className="flex items-center gap-[1vw]">
                  <div className="w-[2.2vw] h-[2.2vw] rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="font-mono text-[0.9vw] text-primary font-semibold">1</span>
                  </div>
                  <p className="font-body text-[1.1vw] text-text/60">Set up LLM client (OpenAI or Anthropic SDK)</p>
                </div>
                <div className="flex items-center gap-[1vw]">
                  <div className="w-[2.2vw] h-[2.2vw] rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="font-mono text-[0.9vw] text-primary font-semibold">2</span>
                  </div>
                  <p className="font-body text-[1.1vw] text-text/60">Define tools (functions the agent can call)</p>
                </div>
                <div className="flex items-center gap-[1vw]">
                  <div className="w-[2.2vw] h-[2.2vw] rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="font-mono text-[0.9vw] text-primary font-semibold">3</span>
                  </div>
                  <p className="font-body text-[1.1vw] text-text/60">Implement the agent loop (plan, act, observe)</p>
                </div>
                <div className="flex items-center gap-[1vw]">
                  <div className="w-[2.2vw] h-[2.2vw] rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="font-mono text-[0.9vw] text-primary font-semibold">4</span>
                  </div>
                  <p className="font-body text-[1.1vw] text-text/60">Test with real queries and iterate</p>
                </div>
              </div>
            </div>
          </div>
          <div className="w-[30vw]">
            <div className="rounded-xl border border-cyan/15 bg-[#111111] p-[1.8vw] h-full">
              <div className="flex items-center gap-[0.6vw] mb-[1.5vh]">
                <div className="w-[0.6vw] h-[0.6vw] rounded-full bg-red-500/60" />
                <div className="w-[0.6vw] h-[0.6vw] rounded-full bg-yellow-500/60" />
                <div className="w-[0.6vw] h-[0.6vw] rounded-full bg-green/60" />
                <span className="font-mono text-[0.8vw] text-muted/40 ml-[0.5vw]">Pre-work Checklist</span>
              </div>
              <div className="space-y-[1.5vh]">
                <div className="flex items-start gap-[0.8vw]">
                  <div className="w-[1.2vw] h-[1.2vw] rounded-sm border border-green/40 flex items-center justify-center flex-shrink-0 mt-[0.2vh]">
                    <svg className="w-[0.8vw] h-[0.8vw] text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="font-mono text-[1vw] text-text/60">Install Python 3.10+ or Node.js 18+</p>
                </div>
                <div className="flex items-start gap-[0.8vw]">
                  <div className="w-[1.2vw] h-[1.2vw] rounded-sm border border-green/40 flex items-center justify-center flex-shrink-0 mt-[0.2vh]">
                    <svg className="w-[0.8vw] h-[0.8vw] text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="font-mono text-[1vw] text-text/60">Get an API key (OpenAI or Anthropic)</p>
                </div>
                <div className="flex items-start gap-[0.8vw]">
                  <div className="w-[1.2vw] h-[1.2vw] rounded-sm border border-green/40 flex items-center justify-center flex-shrink-0 mt-[0.2vh]">
                    <svg className="w-[0.8vw] h-[0.8vw] text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="font-mono text-[1vw] text-text/60">pip install langchain openai</p>
                </div>
                <div className="flex items-start gap-[0.8vw]">
                  <div className="w-[1.2vw] h-[1.2vw] rounded-sm border border-green/40 flex items-center justify-center flex-shrink-0 mt-[0.2vh]">
                    <svg className="w-[0.8vw] h-[0.8vw] text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="font-mono text-[1vw] text-text/60">Clone the starter repo (link shared)</p>
                </div>
                <div className="flex items-start gap-[0.8vw]">
                  <div className="w-[1.2vw] h-[1.2vw] rounded-sm border border-green/40 flex items-center justify-center flex-shrink-0 mt-[0.2vh]">
                    <svg className="w-[0.8vw] h-[0.8vw] text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="font-mono text-[1vw] text-text/60">Familiarize with tool-calling docs</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
