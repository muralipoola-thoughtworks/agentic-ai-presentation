const base = import.meta.env.BASE_URL;
const isAllSlides = typeof window !== "undefined" && window.location.pathname.endsWith("/allslides");

export default function TitleSlide() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg">
      <img
        src={`${base}hero.png`}
        crossOrigin="anonymous"
        className="absolute inset-0 w-full h-full object-cover opacity-40"
        alt="Neural network visualization"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/80 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-bg/90 via-transparent to-transparent" />
      <div className="absolute top-[12vh] left-[7vw] w-[3px] h-[30vh] bg-gradient-to-b from-primary via-primary/40 to-transparent" />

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

      <div className="relative flex h-full flex-col justify-between px-[7vw] py-[8vh]">
        <div className="flex items-center gap-[1vw] mt-[4vh]">
          <div className="h-[0.4vh] w-[3vw] bg-primary" />
          <span className="font-mono text-[1.3vw] tracking-[0.2em] text-primary uppercase">
            Workshop Session
          </span>
        </div>

        <div className="flex flex-col items-center text-center">
          <h1 className="font-display text-[6.2vw] leading-[1.05] font-extrabold tracking-tight text-white">
            Driving Value with
          </h1>
          <h1 className="font-display text-[6.2vw] leading-[1.05] font-extrabold tracking-tight text-primary mt-[0.5vh]">
            GenAI & Agentic AI
          </h1>
          <p className="mt-[2.5vh] max-w-[50vw] font-body text-[1.5vw] leading-relaxed text-text/60 font-light">
            Theory and practical deep-dive into modern AI paradigms, frameworks, and a hands-on proof of concept
          </p>
          <p className={`mt-[4vh] font-display text-[1.6vw] font-semibold text-[#f2617a] ${isAllSlides ? "" : "animate-pulse"}`} style={isAllSlides ? {} : { animationDuration: "2.5s" }}>
            Author: Murali Poola
          </p>
          <div className="mt-[2.5vh] flex items-center justify-center gap-[1.5vw]">
            <div className={`flex items-center gap-[0.6vw] rounded-full border border-green/25 bg-green/8 px-[1.2vw] py-[0.6vh] backdrop-blur-sm ${isAllSlides ? "" : "animate-pulse"}`} style={isAllSlides ? {} : { animationDuration: "2.5s" }}>
              <div className="relative">
                <div className={`w-[0.5vw] h-[0.5vw] rounded-full bg-green ${isAllSlides ? "" : "animate-ping"}`} style={isAllSlides ? {} : { animationDuration: "1.5s" }} />
                <div className="absolute inset-0 w-[0.5vw] h-[0.5vw] rounded-full bg-green" />
              </div>
              <span className="font-mono text-[0.95vw] text-green/80 tracking-wider">System Operational</span>
            </div>
            <div className={`flex items-center gap-[0.6vw] rounded-full border border-primary/25 bg-primary/8 px-[1.2vw] py-[0.6vh] backdrop-blur-sm ${isAllSlides ? "" : "animate-pulse"}`} style={isAllSlides ? {} : { animationDuration: "2.8s" }}>
              <div className="relative">
                <div className={`w-[0.5vw] h-[0.5vw] rounded-full bg-primary ${isAllSlides ? "" : "animate-ping"}`} style={isAllSlides ? {} : { animationDuration: "1.8s" }} />
                <div className="absolute inset-0 w-[0.5vw] h-[0.5vw] rounded-full bg-primary" />
              </div>
              <span className="font-mono text-[0.95vw] text-primary/80 tracking-wider">Ollama Connected</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-[2vw]">
          <span className="font-body text-[1.3vw] text-muted">
            From Concepts to Execution
          </span>
          <div className="h-[1px] w-[8vw] bg-muted/40" />
          <span className="font-mono text-[1.2vw] text-primary/70">
            2026
          </span>
        </div>
      </div>
    </div>
  );
}
