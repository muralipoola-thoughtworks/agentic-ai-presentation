const base = import.meta.env.BASE_URL;
const isAllSlides = typeof window !== "undefined" && window.location.pathname.endsWith("/allslides");

export default function WhatIsGenAI() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg">
      <div className="absolute inset-0 opacity-15 [background:radial-gradient(circle_at_70%_25%,rgba(16,185,129,0.5),transparent_50%),radial-gradient(circle_at_20%_80%,rgba(6,182,212,0.3),transparent_45%)]" />
      <div className="absolute bottom-0 left-0 w-[50vw] h-[40vh] bg-gradient-to-tr from-green/5 to-transparent" />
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
          <span className="font-mono text-[1.1vw] tracking-[0.15em] text-green/80 uppercase">02 / Generative AI</span>
        </div>
        <h2 className="font-display text-[4vw] font-bold tracking-tight text-white leading-[1.05]">
          What is Generative AI?
        </h2>
        <p className="mt-[1.5vh] max-w-[55vw] font-body text-[1.6vw] text-text/70 leading-relaxed">
          AI systems that create new content -- text, images, code, audio, and video -- rather than just analyzing existing data
        </p>
        <div className="mt-[4vh] flex gap-[2.5vw]">
          <div className="flex-1">
            <div className="rounded-xl border border-white/8 bg-surface/60 p-[2vw] backdrop-blur-sm h-full transition-all hover:border-white/20 hover:bg-white/[0.05] hover:shadow-[0_0_15px_rgba(255,255,255,0.06)]">
              <h3 className="font-display text-[1.6vw] font-semibold text-green mb-[2vh]">Gen AI vs Traditional AI</h3>
              <div className="space-y-[2vh]">
                <div className="flex gap-[1.5vw]">
                  <div className="flex-shrink-0 w-[0.3vw] bg-green/40 rounded-full" />
                  <div>
                    <p className="font-body text-[1.3vw] font-medium text-white/90">Traditional AI</p>
                    <p className="font-body text-[1.1vw] text-text/50 mt-[0.3vh]">Classifies, predicts, detects patterns in existing data</p>
                  </div>
                </div>
                <div className="flex gap-[1.5vw]">
                  <div className="flex-shrink-0 w-[0.3vw] bg-primary/40 rounded-full" />
                  <div>
                    <p className="font-body text-[1.3vw] font-medium text-white/90">Generative AI</p>
                    <p className="font-body text-[1.1vw] text-text/50 mt-[0.3vh]">Creates entirely new outputs: code, essays, images, music</p>
                  </div>
                </div>
                <div className="flex gap-[1.5vw]">
                  <div className="flex-shrink-0 w-[0.3vw] bg-accent/40 rounded-full" />
                  <div>
                    <p className="font-body text-[1.3vw] font-medium text-white/90">Key Enabler</p>
                    <p className="font-body text-[1.1vw] text-text/50 mt-[0.3vh]">LLMs are the engine behind most text-based Gen AI</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex-1">
            <div className="rounded-xl border border-white/8 bg-surface/60 p-[2vw] backdrop-blur-sm h-full transition-all hover:border-white/20 hover:bg-white/[0.05] hover:shadow-[0_0_15px_rgba(255,255,255,0.06)]">
              <h3 className="font-display text-[1.6vw] font-semibold text-primary mb-[2vh]">Modalities</h3>
              <div className="grid grid-cols-2 gap-[1.5vw]">
                <div className="rounded-lg bg-white/3 p-[1.2vw] transition-all hover:bg-white/[0.06] hover:shadow-[0_0_12px_rgba(255,255,255,0.04)]">
                  <p className="font-mono text-[1.1vw] text-primary font-medium">Text</p>
                  <p className="font-body text-[1vw] text-text/50 mt-[0.5vh]">ChatGPT, Claude, Copilot</p>
                </div>
                <div className="rounded-lg bg-white/3 p-[1.2vw] transition-all hover:bg-white/[0.06] hover:shadow-[0_0_12px_rgba(255,255,255,0.04)]">
                  <p className="font-mono text-[1.1vw] text-green font-medium">Image</p>
                  <p className="font-body text-[1vw] text-text/50 mt-[0.5vh]">DALL-E, Midjourney, SD</p>
                </div>
                <div className="rounded-lg bg-white/3 p-[1.2vw] transition-all hover:bg-white/[0.06] hover:shadow-[0_0_12px_rgba(255,255,255,0.04)]">
                  <p className="font-mono text-[1.1vw] text-accent font-medium">Code</p>
                  <p className="font-body text-[1vw] text-text/50 mt-[0.5vh]">Copilot, Cursor, Replit</p>
                </div>
                <div className="rounded-lg bg-white/3 p-[1.2vw] transition-all hover:bg-white/[0.06] hover:shadow-[0_0_12px_rgba(255,255,255,0.04)]">
                  <p className="font-mono text-[1.1vw] text-cyan font-medium">Audio/Video</p>
                  <p className="font-body text-[1vw] text-text/50 mt-[0.5vh]">Sora, ElevenLabs, Suno</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-auto flex items-center gap-[1.5vw]">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-green/30 to-transparent" />
          <span className="font-mono text-[1.1vw] text-muted/60">LLMs power the text layer of Gen AI</span>
        </div>
      </div>
    </div>
  );
}
