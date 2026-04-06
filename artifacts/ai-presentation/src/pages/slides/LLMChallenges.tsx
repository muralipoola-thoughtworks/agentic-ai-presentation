import { useState } from "react";

const base = import.meta.env.BASE_URL;
const isAllSlides = typeof window !== "undefined" && window.location.pathname.endsWith("/allslides");

const challenges = [
  {
    title: "Knowledge Cutoff",
    challenge: "LLMs don't know recent events after training",
    solutions: ["RAG (Retrieval-Augmented Generation)", "Connect to live APIs / search", "Periodic fine-tuning or retraining"],
    color: "text-primary",
    bg: "bg-primary/8",
    border: "border-primary/15",
    activeBorder: "border-primary/40",
    activeBg: "bg-primary/15",
    dotColor: "bg-primary/50",
  },
  {
    title: "Hallucinations",
    challenge: "Confident but wrong outputs",
    solutions: ["RAG with trusted sources", "Fact-checking pipelines", "Constrain responses to known data"],
    color: "text-accent",
    bg: "bg-accent/8",
    border: "border-accent/15",
    activeBorder: "border-accent/40",
    activeBg: "bg-accent/15",
    dotColor: "bg-accent/50",
  },
  {
    title: "Bias in Outputs",
    challenge: "Model reflects biases from training data",
    solutions: ["Bias-aware data curation", "Fairness testing", "Human review loops"],
    color: "text-green",
    bg: "bg-green/8",
    border: "border-green/15",
    activeBorder: "border-green/40",
    activeBg: "bg-green/15",
    dotColor: "bg-green/50",
  },
  {
    title: "Explainability",
    challenge: "Hard to understand why the model gave an answer",
    solutions: ["Chain-of-thought prompting", "Provide reasoning steps", "Citation-based responses"],
    color: "text-primary",
    bg: "bg-primary/8",
    border: "border-primary/15",
    activeBorder: "border-primary/40",
    activeBg: "bg-primary/15",
    dotColor: "bg-primary/50",
  },
  {
    title: "Prompt Sensitivity",
    challenge: "Small input changes produce different outputs",
    solutions: ["Standardized prompt templates", "Prompt testing & tuning", "System-level instructions"],
    color: "text-accent",
    bg: "bg-accent/8",
    border: "border-accent/15",
    activeBorder: "border-accent/40",
    activeBg: "bg-accent/15",
    dotColor: "bg-accent/50",
  },
  {
    title: "Compute Cost",
    challenge: "Expensive to train and deploy",
    solutions: ["Model distillation", "Quantization", "Use smaller task-specific models"],
    color: "text-green",
    bg: "bg-green/8",
    border: "border-green/15",
    activeBorder: "border-green/40",
    activeBg: "bg-green/15",
    dotColor: "bg-green/50",
  },
  {
    title: "Data Privacy",
    challenge: "Risk of leaking sensitive data",
    solutions: ["Data anonymization", "Access controls", "Secure deployment environments"],
    color: "text-primary",
    bg: "bg-primary/8",
    border: "border-primary/15",
    activeBorder: "border-primary/40",
    activeBg: "bg-primary/15",
    dotColor: "bg-primary/50",
  },
  {
    title: "Overconfidence",
    challenge: "Model sounds certain even when wrong",
    solutions: ["Confidence scoring", "Allow \"I don't know\" responses", "Human-in-the-loop validation"],
    color: "text-accent",
    bg: "bg-accent/8",
    border: "border-accent/15",
    activeBorder: "border-accent/40",
    activeBg: "bg-accent/15",
    dotColor: "bg-accent/50",
  },
];

export default function LLMChallenges() {
  const [selected, setSelected] = useState<number | null>(null);

  const active = selected !== null ? challenges[selected] : null;

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg" data-interactive>
      <div className="absolute inset-0 opacity-15 [background:radial-gradient(circle_at_70%_30%,rgba(242,97,122,0.3),transparent_50%),radial-gradient(circle_at_20%_60%,rgba(6,182,212,0.3),transparent_45%)]" />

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

      <div className="relative flex h-full flex-col px-[5vw] pt-[3vh] pb-[3vh]">
        <div className="flex items-center gap-[0.8vw] mb-[0.8vh] mt-[1vh] ml-[18vw]">
          <div className="h-[0.4vh] w-[2vw] bg-accent" />
          <span className="font-mono text-[1.1vw] tracking-[0.15em] text-accent/80 uppercase">05 / Challenges</span>
        </div>
        <h2 className="font-display text-[3vw] font-bold tracking-tight text-white leading-[1.05] ml-[18vw]">
          LLM Challenges & Mitigation
        </h2>

        <div className="mt-[2.5vh] grid grid-cols-4 grid-rows-2 gap-[1.5vw] auto-rows-fr" style={{ height: "62vh" }}>
          {challenges.map((item, i) => {
            const isActive = selected === i;
            return (
              <div
                key={i}
                onClick={() => setSelected(prev => prev === i ? null : i)}
                className={`rounded-xl border p-[1.5vw] backdrop-blur-sm transition-all duration-300 cursor-pointer flex flex-col select-none ${
                  isActive
                    ? `${item.activeBorder} ${item.activeBg} scale-[1.03] shadow-lg ring-1 ring-white/10`
                    : `${item.border} ${item.bg} hover:scale-[1.02] hover:border-white/15 hover:shadow-[0_0_15px_rgba(255,255,255,0.06)]`
                }`}
              >
                <div className="flex items-center gap-[0.5vw] mb-[1vh]">
                  <span className={`font-mono text-[0.7vw] ${item.color} opacity-50`}>{String(i + 1).padStart(2, "0")}</span>
                  <h3 className={`font-display text-[1.15vw] font-bold ${item.color}`}>{item.title}</h3>
                </div>
                <p className="font-body text-[0.9vw] text-text/50 leading-relaxed">{item.challenge}</p>

                {isActive && active && (
                  <div className="mt-auto pt-[1.5vh] border-t border-white/8">
                    <span className="font-mono text-[0.6vw] text-green/60 uppercase tracking-wider">Mitigation</span>
                    <div className="mt-[0.5vh] space-y-[0.4vh]">
                      {active.solutions.map((sol, j) => (
                        <div key={j} className="flex items-start gap-[0.4vw]">
                          <div className={`w-[0.3vw] h-[0.3vw] rounded-full ${active.dotColor} mt-[0.45vh] shrink-0`} />
                          <span className="font-body text-[0.8vw] text-text/60 leading-snug">{sol}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {active && selected !== null && (
        <div
          className="absolute inset-0 flex items-center justify-center z-30"
          onClick={() => setSelected(null)}
        >
          <div className="absolute inset-0 bg-bg/80 backdrop-blur-sm" />
          <div
            key={selected}
            className={`relative w-[60vw] rounded-2xl border ${active.activeBorder} bg-[#0d0d0d]/95 backdrop-blur-md p-[3vw] shadow-2xl ${isAllSlides ? "" : "animate-[fadeIn_0.3s_ease-out]"}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              onClick={() => setSelected(null)}
              className="absolute top-[1.5vw] right-[1.5vw] w-[2.2vw] h-[2.2vw] rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-muted/50 hover:text-white hover:bg-white/10 hover:shadow-[0_0_10px_rgba(255,255,255,0.1)] transition-all cursor-pointer"
            >
              <svg className="w-[1vw] h-[1vw]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>

            <div className="flex items-center gap-[1vw] mb-[3vh]">
              <div className={`w-[3.5vw] h-[3.5vw] rounded-xl ${active.activeBg} border ${active.activeBorder} flex items-center justify-center`}>
                <span className={`font-mono text-[1.4vw] font-bold ${active.color}`}>
                  {String(selected + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className={`font-display text-[2.4vw] font-bold ${active.color}`}>{active.title}</h3>
            </div>

            <div className="grid grid-cols-2 gap-[2vw]">
              <div className="rounded-xl border border-[#f2617a]/15 bg-[#f2617a]/5 p-[2vw]">
                <div className="flex items-center gap-[0.6vw] mb-[1.5vh]">
                  <svg className="w-[1.2vw] h-[1.2vw] text-[#f2617a]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                  </svg>
                  <span className="font-mono text-[0.9vw] text-[#f2617a]/80 uppercase tracking-wider">Challenge</span>
                </div>
                <p className="font-body text-[1.35vw] text-text/75 leading-relaxed">{active.challenge}</p>
              </div>

              <div className="rounded-xl border border-green/15 bg-green/5 p-[2vw]">
                <div className="flex items-center gap-[0.6vw] mb-[1.5vh]">
                  <svg className="w-[1.2vw] h-[1.2vw] text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="font-mono text-[0.9vw] text-green/80 uppercase tracking-wider">Mitigation</span>
                </div>
                <div className="space-y-[1.2vh]">
                  {active.solutions.map((sol, j) => (
                    <div key={j} className="flex items-start gap-[0.6vw]">
                      <div className={`w-[0.4vw] h-[0.4vw] rounded-full ${active.dotColor} mt-[0.6vh] shrink-0`} />
                      <span className="font-body text-[1.15vw] text-text/65 leading-snug">{sol}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(12px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
}
