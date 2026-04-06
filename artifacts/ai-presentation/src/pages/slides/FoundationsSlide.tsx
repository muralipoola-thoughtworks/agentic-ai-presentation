const base = import.meta.env.BASE_URL;
const isAllSlides = typeof window !== "undefined" && window.location.pathname.endsWith("/allslides");

const layers = [
  { label: "Artificial Intelligence (AI)", size: "w-[42vw] h-[42vw]", border: "border-accent/30", bg: "bg-accent/5" },
  { label: "Machine Learning (ML)", size: "w-[33vw] h-[33vw]", border: "border-green/30", bg: "bg-green/5" },
  { label: "Deep Learning", size: "w-[24vw] h-[24vw]", border: "border-primary/30", bg: "bg-primary/5" },
  { label: "Generative AI", size: "w-[16vw] h-[16vw]", border: "border-cyan/30", bg: "bg-cyan/5" },
  { label: "LLMs", size: "w-[9vw] h-[9vw]", border: "border-[#f2617a]/40", bg: "bg-[#f2617a]/8" },
];

const labelColors = ["text-accent/90", "text-green/90", "text-primary/90", "text-cyan/90", "text-[#f2617a]/95"];

const combined = [
  { term: "AI", desc: "Rule-based + learning systems", example: "Alexa, self-driving cars", color: "text-accent", barColor: "bg-accent/20 border-accent/25" },
  { term: "ML", desc: "Learns patterns from data", example: "Netflix recommendations, fraud detection", color: "text-green", barColor: "bg-green/20 border-green/25" },
  { term: "Deep Learning", desc: "Neural networks (scale + complexity)", example: "Facial recognition, autonomous driving", color: "text-primary", barColor: "bg-primary/20 border-primary/25" },
  { term: "Generative AI", desc: "Creates new content", example: "AI art tools, ChatGPT, DALL\u00B7E", color: "text-cyan", barColor: "bg-cyan/20 border-cyan/25" },
  { term: "LLMs", desc: "Text reasoning engines", example: "GPT-4, Claude, Gemini, LLaMA", color: "text-[#f2617a]", barColor: "bg-[#f2617a]/20 border-[#f2617a]/25" },
];

export default function FoundationsSlide() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg">
      <div className="absolute inset-0 opacity-15 [background:radial-gradient(circle_at_30%_50%,rgba(6,182,212,0.4),transparent_50%)]" />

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

      <div className="relative flex h-full">
        <div className="flex-1 flex flex-col items-center justify-center">
          <div className="relative flex items-center justify-center">
            {layers.map((layer, i) => (
              <div
                key={i}
                className={`absolute ${layer.size} rounded-full border ${layer.border} ${layer.bg} flex items-end justify-center backdrop-blur-[1px]`}
              >
                {i < 4 && (
                  <span className={`font-mono text-[1vw] font-medium ${labelColors[i]} mb-[1vh] tracking-wider`}>
                    {layer.label}
                  </span>
                )}
                {i === 4 && (
                  <span className={`font-display text-[1.3vw] font-bold ${labelColors[i]} absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2`}>
                    {layer.label}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="w-[40vw] flex flex-col justify-center pr-[4vw] py-[8vh]">
          <div className="flex items-center gap-[0.8vw] mb-[1vh]">
            <div className="h-[0.4vh] w-[2vw] bg-primary" />
            <span className="font-mono text-[1.1vw] tracking-[0.15em] text-primary/80 uppercase">01 / Foundations</span>
          </div>
          <h2 className="font-display text-[3vw] font-bold tracking-tight text-white leading-[1.1] mb-[1.5vh]">
            AI Landscape
          </h2>
          <p className="font-body text-[1.2vw] text-text/50 font-light italic mb-[3vh] max-w-[34vw]">
            AI is not new. What's new is its ability to create, reason, and act autonomously.
          </p>

          <div className="rounded-xl border border-white/8 bg-surface/60 p-[1.5vw] backdrop-blur-sm">
            <div className="space-y-[1.2vh]">
              {combined.map((item, i) => (
                <div key={i} className={`rounded-lg border ${item.barColor} px-[1vw] py-[0.8vh] transition-all hover:border-white/20 hover:bg-white/[0.05] hover:shadow-[0_0_15px_rgba(255,255,255,0.06)]`}>
                  <div className="flex items-baseline gap-[0.6vw]">
                    <span className={`font-mono text-[0.95vw] font-semibold ${item.color} min-w-[7vw]`}>{item.term}</span>
                    <span className="font-body text-[0.95vw] text-text/60">{item.desc}</span>
                  </div>
                  <p className="font-body text-[0.85vw] text-text/45 mt-[0.3vh] pl-[7.6vw] italic">{item.example}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
