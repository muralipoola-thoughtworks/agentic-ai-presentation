const base = import.meta.env.BASE_URL;
const isAllSlides = typeof window !== "undefined" && window.location.pathname.endsWith("/allslides");

export default function WhatIsLLM() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg">
      <div className="absolute inset-0 opacity-20 [background:radial-gradient(circle_at_25%_30%,rgba(6,182,212,0.5),transparent_50%),radial-gradient(circle_at_80%_70%,rgba(14,165,233,0.3),transparent_45%)]" />
      <div className="absolute top-0 right-0 w-[40vw] h-[40vh] bg-gradient-to-bl from-primary/5 to-transparent" />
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
          <span className="font-mono text-[1.1vw] tracking-[0.15em] text-primary/80 uppercase">04 / LLMs</span>
        </div>
        <h2 className="font-display text-[3.6vw] font-bold tracking-tight text-white leading-[1.05]">
          What is an LLM?
        </h2>

        <div className="mt-[2vh] flex flex-col gap-[1vh]">
          <div className="flex items-start gap-[1vw] rounded-lg border border-green/15 bg-green/5 px-[1.5vw] py-[1.2vh] transition-all hover:border-green/30 hover:bg-green/[0.08] hover:shadow-[0_0_15px_rgba(16,185,129,0.2)]">
            <span className="font-mono text-[1vw] text-green font-semibold mt-[0.2vh] shrink-0">Foundation Model</span>
            <p className="font-body text-[1.1vw] text-text/65 leading-relaxed">A large, general-purpose AI model trained on massive data that can be adapted to many different tasks.</p>
          </div>
          <div className="flex items-start gap-[1vw] rounded-lg border border-primary/15 bg-primary/5 px-[1.5vw] py-[1.2vh] transition-all hover:border-primary/30 hover:bg-primary/[0.08] hover:shadow-[0_0_15px_rgba(6,182,212,0.2)]">
            <span className="font-mono text-[1vw] text-primary font-semibold mt-[0.2vh] shrink-0">LLMs</span>
            <p className="font-body text-[1.1vw] text-text/65 leading-relaxed">A type of foundation model focused specifically on language (text) -- trained on billions of tokens to understand and generate human language.</p>
          </div>
        </div>

        <div className="mt-[3vh] grid grid-cols-3 gap-[2.5vw]">
          <div className="rounded-xl border border-white/8 bg-surface/60 p-[2vw] backdrop-blur-sm transition-all hover:border-white/20 hover:bg-white/[0.05] hover:shadow-[0_0_15px_rgba(255,255,255,0.06)]">
            <div className="flex items-center justify-center w-[3.5vw] h-[3.5vw] rounded-lg bg-primary/10 mb-[2vh]">
              <svg className="w-[2vw] h-[2vw] text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
              </svg>
            </div>
            <h3 className="font-display text-[1.5vw] font-semibold text-white mb-[1vh]">Training</h3>
            <p className="font-body text-[1.2vw] text-text/60 leading-relaxed">Pre-trained on billions of tokens from books, code, and web data using self-supervised learning</p>
          </div>
          <div className="rounded-xl border border-white/8 bg-surface/60 p-[2vw] backdrop-blur-sm transition-all hover:border-white/20 hover:bg-white/[0.05] hover:shadow-[0_0_15px_rgba(255,255,255,0.06)]">
            <div className="flex items-center justify-center w-[3.5vw] h-[3.5vw] rounded-lg bg-green/10 mb-[2vh]">
              <svg className="w-[2vw] h-[2vw] text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
              </svg>
            </div>
            <h3 className="font-display text-[1.5vw] font-semibold text-white mb-[1vh]">Capabilities</h3>
            <p className="font-body text-[1.2vw] text-text/60 leading-relaxed">Text generation, summarization, translation, code completion, reasoning, and question answering</p>
          </div>
          <div className="rounded-xl border border-white/8 bg-surface/60 p-[2vw] backdrop-blur-sm transition-all hover:border-white/20 hover:bg-white/[0.05] hover:shadow-[0_0_15px_rgba(255,255,255,0.06)]">
            <div className="flex items-center justify-center w-[3.5vw] h-[3.5vw] rounded-lg bg-accent/10 mb-[2vh]">
              <svg className="w-[2vw] h-[2vw] text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
              </svg>
            </div>
            <h3 className="font-display text-[1.5vw] font-semibold text-white mb-[1vh]">Examples</h3>
            <p className="font-body text-[1.2vw] text-text/60 leading-relaxed">GPT-4, Claude, Gemini, LLaMA, Mistral -- each with different strengths and parameter counts</p>
          </div>
        </div>
        <div className="mt-[4vh] flex items-center gap-[1.5vw]">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-primary/30 to-transparent" />
          <span className="font-mono text-[1.1vw] text-muted/60">The foundation layer of modern AI</span>
        </div>
      </div>
    </div>
  );
}
