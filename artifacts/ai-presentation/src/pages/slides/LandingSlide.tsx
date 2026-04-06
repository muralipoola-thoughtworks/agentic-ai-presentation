import { useNavigate } from "react-router-dom";

const base = import.meta.env.BASE_URL;
const isAllSlides = typeof window !== "undefined" && window.location.pathname.endsWith("/allslides");

export default function LandingSlide() {
  const navigate = useNavigate();

  const startPresentation = () => {
    if (!isAllSlides) navigate("/slide2");
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg">
      <div className="absolute inset-0 [background:radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.08),transparent_60%)]" />
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] rounded-full border border-primary/5 opacity-30" />
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[35vw] h-[35vw] rounded-full border border-primary/8 opacity-20" />
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[20vw] h-[20vw] rounded-full border border-primary/10 opacity-15" />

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

      <div className="relative flex h-full flex-col items-center justify-center">
        <p className="font-display text-[1.6vw] font-normal tracking-[0.15em] text-white/70 uppercase mb-[6vh]">
          READY TO DEMO
        </p>
        <div className={`flex flex-col items-center gap-[2vh] ${isAllSlides ? "" : "animate-pulse"}`}>
          <button onClick={startPresentation} className="relative flex items-center justify-center cursor-pointer group" data-interactive>
            <div className={`absolute w-[10vw] h-[10vw] rounded-full bg-primary/10 ${isAllSlides ? "" : "animate-ping"}`} style={isAllSlides ? {} : { animationDuration: "2s" }} />
            <div className="relative w-[8vw] h-[8vw] rounded-full bg-gradient-to-br from-primary/30 to-primary/10 border border-primary/30 flex items-center justify-center backdrop-blur-sm transition-all group-hover:border-primary/50 group-hover:shadow-[0_0_25px_rgba(6,182,212,0.3)]">
              <svg className="w-[3vw] h-[3vw] text-primary ml-[0.3vw]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </button>
          <span className="font-mono text-[1.3vw] tracking-[0.15em] text-primary/70 uppercase">
            Start Presentation
          </span>
        </div>
      </div>
      <div className="absolute bottom-[4vh] left-0 right-0 flex justify-center">
        <span className="font-body text-[1.1vw] text-muted/40">
          Click the play button to begin
        </span>
      </div>
    </div>
  );
}
