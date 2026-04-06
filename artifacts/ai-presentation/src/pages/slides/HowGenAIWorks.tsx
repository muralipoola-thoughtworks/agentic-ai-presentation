const base = import.meta.env.BASE_URL;
const isAllSlides = typeof window !== "undefined" && window.location.pathname.endsWith("/allslides");

const steps = [
  {
    num: "01",
    title: "Pre-training",
    desc: "Learns language patterns from massive text datasets using self-supervised learning",
    color: "text-accent",
    numBg: "bg-accent/15",
    icon: (
      <svg className="w-[2vw] h-[2vw] text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Prompting",
    desc: "User input guides behavior -- the prompt shapes what the model focuses on and how it responds",
    color: "text-green",
    numBg: "bg-green/15",
    icon: (
      <svg className="w-[2vw] h-[2vw] text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Inference",
    desc: "Generates output probabilistically -- predicting the most likely next token, one at a time",
    color: "text-primary",
    numBg: "bg-primary/15",
    icon: (
      <svg className="w-[2vw] h-[2vw] text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
];

export default function HowGenAIWorks() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg">
      <div className="absolute inset-0 opacity-15 [background:radial-gradient(circle_at_60%_40%,rgba(16,185,129,0.4),transparent_50%),radial-gradient(circle_at_20%_70%,rgba(6,182,212,0.3),transparent_45%)]" />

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
        <div className="flex items-center gap-[0.8vw] mb-[1.5vh] mt-[8vh]">
          <div className="h-[0.4vh] w-[2vw] bg-green" />
          <span className="font-mono text-[1.1vw] tracking-[0.15em] text-green/80 uppercase">03 / How It Works</span>
        </div>
        <h2 className="font-display text-[3.5vw] font-bold tracking-tight text-white leading-[1.05]">
          How Generative AI Works
        </h2>
        <p className="mt-[1vh] max-w-[50vw] font-body text-[1.4vw] text-text/50 font-light">
          A simplified 3-step mental model
        </p>

        <div className="mt-[4vh] flex gap-[2vw] flex-1">
          <div className="flex-1 flex flex-col gap-[2vh]">
            {steps.map((step, i) => (
              <div key={i} className="flex items-start gap-[1.5vw] rounded-xl border border-white/8 bg-surface/60 p-[2vw] backdrop-blur-sm flex-1 transition-all hover:border-white/20 hover:bg-white/[0.05] hover:shadow-[0_0_15px_rgba(255,255,255,0.06)]">
                <div className="flex flex-col items-center gap-[1vh]">
                  <div className={`w-[3.5vw] h-[3.5vw] rounded-lg ${step.numBg} flex items-center justify-center`}>
                    {step.icon}
                  </div>
                  <span className={`font-mono text-[0.8vw] ${step.color}/60`}>{step.num}</span>
                </div>
                <div className="flex-1">
                  <h3 className={`font-display text-[1.6vw] font-bold ${step.color}`}>{step.title}</h3>
                  <p className="font-body text-[1.15vw] text-text/55 mt-[0.5vh] leading-relaxed">{step.desc}</p>
                </div>
                {i < 2 && (
                  <div className="absolute right-[2vw] bottom-[-1.5vh] text-muted/20">
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="w-[28vw] flex flex-col justify-center">
            <div className="rounded-xl border border-primary/20 bg-surface/80 p-[2.5vw] backdrop-blur-sm transition-all hover:border-primary/35 hover:bg-white/[0.05] hover:shadow-[0_0_15px_rgba(6,182,212,0.2)]">
              <div className="flex items-center gap-[0.8vw] mb-[2vh]">
                <svg className="w-[1.8vw] h-[1.8vw] text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 6.087c0-.355.186-.676.401-.959.221-.29.349-.634.349-1.003 0-1.036-1.007-1.875-2.25-1.875s-2.25.84-2.25 1.875c0 .369.128.713.349 1.003.215.283.401.604.401.959v0a.64.64 0 01-.657.643 48.39 48.39 0 01-4.163-.3c.186 1.613.293 3.25.315 4.907a.656.656 0 01-.658.663v0c-.355 0-.676-.186-.959-.401a1.647 1.647 0 00-1.003-.349c-1.036 0-1.875 1.007-1.875 2.25s.84 2.25 1.875 2.25c.369 0 .713-.128 1.003-.349.283-.215.604-.401.959-.401v0c.31 0 .555.26.532.57a48.039 48.039 0 01-.642 5.056c1.518.19 3.058.309 4.616.354a.64.64 0 00.657-.643v0c0-.355-.186-.676-.401-.959a1.647 1.647 0 01-.349-1.003c0-1.035 1.008-1.875 2.25-1.875 1.243 0 2.25.84 2.25 1.875 0 .369-.128.713-.349 1.003-.215.283-.401.604-.401.959v0c0 .333.277.599.61.58a48.1 48.1 0 005.427-.63 48.05 48.05 0 00.582-4.717.532.532 0 00-.533-.57v0c-.355 0-.676.186-.959.401-.29.221-.634.349-1.003.349-1.035 0-1.875-1.007-1.875-2.25s.84-2.25 1.875-2.25c.37 0 .713.128 1.003.349.283.215.604.401.959.401v0a.656.656 0 00.658-.663 48.422 48.422 0 00-.37-5.36c-1.886.342-3.81.574-5.766.689a.578.578 0 01-.61-.58v0z" />
                </svg>
                <h3 className="font-display text-[1.5vw] font-semibold text-white">Core Concept</h3>
              </div>
              <div className="rounded-lg bg-primary/5 border border-primary/15 p-[1.5vw]">
                <p className="font-display text-[1.4vw] font-medium text-primary leading-relaxed text-center">
                  "Prediction engine for the next best token"
                </p>
              </div>
              <div className="mt-[2vh] space-y-[1vh]">
                <div className="flex items-center gap-[0.8vw]">
                  <div className="w-[0.4vw] h-[0.4vw] rounded-full bg-accent/60" />
                  <span className="font-body text-[1vw] text-text/50">Tokens = words, subwords, or characters</span>
                </div>
                <div className="flex items-center gap-[0.8vw]">
                  <div className="w-[0.4vw] h-[0.4vw] rounded-full bg-green/60" />
                  <span className="font-body text-[1vw] text-text/50">Each token is predicted based on context</span>
                </div>
                <div className="flex items-center gap-[0.8vw]">
                  <div className="w-[0.4vw] h-[0.4vw] rounded-full bg-primary/60" />
                  <span className="font-body text-[1vw] text-text/50">Temperature controls randomness</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
