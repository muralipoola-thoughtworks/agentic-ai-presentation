const base = import.meta.env.BASE_URL;
const isAllSlides = typeof window !== "undefined" && window.location.pathname.endsWith("/allslides");

const steps = [
  {
    num: "1",
    title: "User Query",
    desc: "User asks a question",
    color: "text-primary",
    bg: "bg-primary/10",
    border: "border-primary/20",
  },
  {
    num: "2",
    title: "Retrieval",
    desc: "System searches a knowledge base, documents, or database",
    color: "text-accent",
    bg: "bg-accent/10",
    border: "border-accent/20",
  },
  {
    num: "3",
    title: "Augmentation",
    desc: "Relevant information is added to the prompt",
    color: "text-green",
    bg: "bg-green/10",
    border: "border-green/20",
  },
  {
    num: "4",
    title: "Generation",
    desc: "LLM generates an answer using both retrieved data and its own knowledge",
    color: "text-primary",
    bg: "bg-primary/10",
    border: "border-primary/20",
  },
  {
    num: "5",
    title: "Final Response",
    desc: "More accurate and grounded output",
    color: "text-accent",
    bg: "bg-accent/10",
    border: "border-accent/20",
  },
];

export default function WhatIsRAG() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg">
      <div className="absolute inset-0 opacity-15 [background:radial-gradient(circle_at_30%_40%,rgba(6,182,212,0.4),transparent_50%),radial-gradient(circle_at_75%_65%,rgba(16,185,129,0.3),transparent_45%)]" />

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
        <div className="flex flex-col justify-center w-[42vw] pl-[7vw] pr-[3vw]">
          <div className="flex items-center gap-[0.8vw] mb-[1.5vh]">
            <div className="h-[0.4vh] w-[2vw] bg-primary" />
            <span className="font-mono text-[1.1vw] tracking-[0.15em] text-primary/80 uppercase">06 / RAG</span>
          </div>
          <h2 className="font-display text-[3.8vw] font-bold tracking-tight text-white leading-[1.05]">
            What is RAG?
          </h2>
          <p className="mt-[2vh] font-body text-[1.3vw] text-text/65 leading-relaxed">
            RAG (Retrieval-Augmented Generation) is a technique that improves LLM responses by retrieving relevant external information and using it to generate more accurate answers.
          </p>
          <div className="mt-[2.5vh] rounded-lg border border-green/20 bg-green/5 px-[1.5vw] py-[1.2vh] transition-all hover:border-green/35 hover:bg-green/[0.08] hover:shadow-[0_0_15px_rgba(16,185,129,0.2)]">
            <p className="font-body text-[1.15vw] text-green/80 leading-relaxed italic">
              Instead of relying only on what the model learned during training, it looks up real data first.
            </p>
          </div>
        </div>

        <div className="flex-1 flex flex-col justify-center pr-[5vw] pl-[2vw]">
          <h3 className="font-display text-[1.8vw] font-semibold text-white mb-[1vh]">How RAG Works</h3>

          <div className="flex items-center gap-[0.5vw] mb-[3vh] flex-wrap">
            {["User Query", "Retrieve", "Augment", "Generate", "Response"].map((label, i) => (
              <div key={i} className="flex items-center gap-[0.5vw]">
                <span className="font-mono text-[0.85vw] text-primary/70 bg-primary/10 rounded px-[0.6vw] py-[0.3vh]">{label}</span>
                {i < 4 && (
                  <svg className="w-[1vw] h-[1vw] text-muted/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                )}
              </div>
            ))}
          </div>

          <div className="space-y-[1.2vh]">
            {steps.map((step, i) => (
              <div key={i} className={`flex items-start gap-[1vw] rounded-xl border ${step.border} ${step.bg} p-[1.2vw] backdrop-blur-sm transition-all hover:border-white/20 hover:bg-white/[0.05] hover:shadow-[0_0_15px_rgba(255,255,255,0.06)]`}>
                <div className={`w-[2.5vw] h-[2.5vw] rounded-lg ${step.bg} border ${step.border} flex items-center justify-center shrink-0`}>
                  <span className={`font-mono text-[1.1vw] font-bold ${step.color}`}>{step.num}</span>
                </div>
                <div>
                  <h4 className={`font-display text-[1.15vw] font-semibold ${step.color}`}>{step.title}</h4>
                  <p className="font-body text-[0.95vw] text-text/55 leading-relaxed mt-[0.2vh]">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
