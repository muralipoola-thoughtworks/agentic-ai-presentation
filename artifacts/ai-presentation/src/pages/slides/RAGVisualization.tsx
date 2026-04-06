const base = import.meta.env.BASE_URL;
const isAllSlides = typeof window !== "undefined" && window.location.pathname.endsWith("/allslides");

const a = (delay: string, dur: string) =>
  isAllSlides ? { opacity: 1 } : { animationDelay: delay, animationDuration: dur };

const cls = (name: string, fallback = "") =>
  isAllSlides ? fallback : name;

export default function RAGVisualization() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg">
      <div className="absolute inset-0 opacity-15 [background:radial-gradient(circle_at_30%_40%,rgba(6,182,212,0.3),transparent_55%),radial-gradient(circle_at_80%_65%,rgba(16,185,129,0.2),transparent_45%)]" />

      <div className="absolute top-[3vh] left-[4vw] z-20">
        <div className={`rounded-lg border border-primary/20 bg-surface/60 backdrop-blur-sm px-[1.5vw] py-[1.2vh] ${isAllSlides ? "" : "animate-pulse"}`} style={isAllSlides ? {} : { animationDuration: "3s" }}>
          <img src={`${base}thoughtworks-logo-white.svg`} crossOrigin="anonymous" className="h-[3vh] w-auto opacity-90" alt="Thoughtworks" />
          <p className="font-mono text-[0.85vw] tracking-[0.12em] text-primary/70 mt-[0.6vh] uppercase">Design Engineering AI</p>
        </div>
      </div>

      <div className="relative flex flex-col h-full items-center justify-center px-[3vw]">
        <div className="flex items-center gap-[0.8vw] mb-[0.8vh]">
          <div className="h-[0.4vh] w-[2vw] bg-primary" />
          <span className="font-mono text-[1vw] tracking-[0.15em] text-primary/80 uppercase">07 / RAG Workflow</span>
          <div className="h-[0.4vh] w-[2vw] bg-primary" />
        </div>
        <h2 className={`font-display text-[2.8vw] font-bold tracking-tight text-white leading-[1.1] mb-[3vh] ${cls("animate-[rvFadeIn_0.8s_ease-out_both]")}`}>
          How RAG Works
        </h2>

        <svg viewBox="0 0 920 380" className="w-[92vw] max-w-[1200px]" xmlns="http://www.w3.org/2000/svg">

          {/* ===== USER ===== */}
          <g className={cls("animate-[rvFadeIn_0.5s_ease-out_both]")} style={a("0.3s", "0.5s")}>
            <rect x="0" y="110" width="140" height="130" rx="14" fill="#06b6d410" stroke="#06b6d440" strokeWidth="2" />
            <circle cx="70" cy="148" r="18" fill="none" stroke="#06b6d4" strokeWidth="1.5" />
            <circle cx="70" cy="144" r="6" fill="none" stroke="#06b6d4" strokeWidth="1.2" />
            <path d="M54 164 Q70 174 86 164" fill="none" stroke="#06b6d4" strokeWidth="1.2" />
            <text x="70" y="196" textAnchor="middle" fill="#06b6d4" fontFamily="Inter,sans-serif" fontWeight="700" fontSize="18">User</text>
            <text x="70" y="216" textAnchor="middle" fill="#06b6d480" fontFamily="JetBrains Mono,monospace" fontSize="11">Sends query</text>
          </g>

          {/* Arrow User → App */}
          <g className={cls("animate-[rvDrawArrow_0.4s_ease-out_both]")} style={a("0.7s", "0.4s")}>
            <line x1="145" y1="175" x2="185" y2="175" stroke="#06b6d450" strokeWidth="2" strokeDasharray="5 4" />
            <polygon points="185,169 198,175 185,181" fill="#06b6d460" />
            <text x="170" y="162" textAnchor="middle" fill="#06b6d470" fontFamily="JetBrains Mono,monospace" fontSize="12">①</text>
          </g>

          {/* ===== APPLICATION (large container) ===== */}
          <g className={cls("animate-[rvFadeIn_0.5s_ease-out_both]")} style={a("1s", "0.5s")}>
            <rect x="202" y="10" width="380" height="360" rx="18" fill="#f2617a05" stroke="#f2617a30" strokeWidth="2" />
            <text x="392" y="42" textAnchor="middle" fill="#f2617a" fontFamily="Inter,sans-serif" fontWeight="700" fontSize="20">Application</text>
            <text x="392" y="62" textAnchor="middle" fill="#f2617a60" fontFamily="JetBrains Mono,monospace" fontSize="11">Orchestrates the RAG pipeline</text>
          </g>

          {/* --- Inside App: Retriever --- */}
          <g className={cls("animate-[rvFadeIn_0.5s_ease-out_both]")} style={a("1.4s", "0.5s")}>
            <rect x="225" y="80" width="200" height="100" rx="12" fill="#10b98110" stroke="#10b98135" strokeWidth="1.5" />
            <circle cx="275" cy="115" r="12" fill="none" stroke="#10b981" strokeWidth="1.3" />
            <line x1="283" y1="123" x2="290" y2="130" stroke="#10b981" strokeWidth="1.8" strokeLinecap="round" />
            <text x="350" y="120" textAnchor="middle" fill="#10b981" fontFamily="Inter,sans-serif" fontWeight="700" fontSize="16">Retriever</text>
            <text x="345" y="140" textAnchor="middle" fill="#10b98180" fontFamily="JetBrains Mono,monospace" fontSize="10">Searches knowledge</text>
            <text x="325" y="165" textAnchor="middle" fill="#10b98160" fontFamily="JetBrains Mono,monospace" fontSize="10">② Sends query</text>
          </g>

          {/* Arrow Retriever → Vector DB (exits App) */}
          <g className={cls("animate-[rvDrawArrow_0.4s_ease-out_both]")} style={a("1.8s", "0.4s")}>
            <path d="M430 130 L600 130" fill="none" stroke="#10b98140" strokeWidth="2" strokeDasharray="5 4" />
            <polygon points="600,124 613,130 600,136" fill="#10b98160" />
            <text x="515" y="118" textAnchor="middle" fill="#10b98160" fontFamily="JetBrains Mono,monospace" fontSize="11">③ Query</text>
          </g>

          {/* ===== VECTOR DB (external) ===== */}
          <g className={cls("animate-[rvFadeIn_0.5s_ease-out_both]")} style={a("2.1s", "0.5s")}>
            <rect x="618" y="70" width="200" height="140" rx="14" fill="#10b98108" stroke="#10b98130" strokeWidth="2" />
            <ellipse cx="718" cy="105" rx="32" ry="12" fill="none" stroke="#10b981" strokeWidth="1.2" />
            <ellipse cx="718" cy="118" rx="32" ry="12" fill="none" stroke="#10b98180" strokeWidth="1.2" />
            <ellipse cx="718" cy="131" rx="32" ry="12" fill="none" stroke="#10b98160" strokeWidth="1.2" />
            <text x="718" y="168" textAnchor="middle" fill="#10b981" fontFamily="Inter,sans-serif" fontWeight="700" fontSize="17">Vector DB</text>
            <text x="718" y="188" textAnchor="middle" fill="#10b98180" fontFamily="JetBrains Mono,monospace" fontSize="10">Knowledge Base</text>
          </g>

          {/* Arrow Vector DB → returns docs back into App */}
          <g className={cls("animate-[rvDrawArrow_0.5s_ease-out_both]")} style={a("2.5s", "0.5s")}>
            <path d="M718 215 L718 232 L430 232" fill="none" stroke="#10b98140" strokeWidth="2" strokeDasharray="5 4" />
            <polygon points="430,226 417,232 430,238" fill="#10b98160" />
            <text x="570" y="250" textAnchor="middle" fill="#10b98160" fontFamily="JetBrains Mono,monospace" fontSize="11">④ Returns relevant documents</text>
          </g>

          {/* Arrow inside App: Retriever → Augment */}
          <g className={cls("animate-[rvDrawArrow_0.3s_ease-out_both]")} style={a("2.7s", "0.3s")}>
            <line x1="325" y1="240" x2="325" y2="260" stroke="#f2617a30" strokeWidth="1.5" strokeDasharray="4 3" />
            <polygon points="319,260 325,270 331,260" fill="#f2617a40" />
          </g>

          {/* --- Inside App: Augment Query --- */}
          <g className={cls("animate-[rvFadeIn_0.5s_ease-out_both]")} style={a("2.9s", "0.5s")}>
            <rect x="225" y="275" width="200" height="80" rx="12" fill="#f2617a08" stroke="#f2617a25" strokeWidth="1.5" strokeDasharray="5 4" />
            <text x="325" y="306" textAnchor="middle" fill="#f2617a" fontFamily="Inter,sans-serif" fontWeight="700" fontSize="15">Augment Query</text>
            <text x="325" y="326" textAnchor="middle" fill="#f2617a70" fontFamily="JetBrains Mono,monospace" fontSize="10">query + retrieved context</text>
            <text x="325" y="346" textAnchor="middle" fill="#f2617a50" fontFamily="JetBrains Mono,monospace" fontSize="10">⑤ Builds augmented prompt</text>
          </g>

          {/* Arrow Augment → LLM (exits App) */}
          <g className={cls("animate-[rvDrawArrow_0.4s_ease-out_both]")} style={a("3.3s", "0.4s")}>
            <path d="M430 315 L600 315" fill="none" stroke="#f2617a40" strokeWidth="2" strokeDasharray="5 4" />
            <polygon points="600,309 613,315 600,321" fill="#f2617a60" />
            <text x="515" y="303" textAnchor="middle" fill="#f2617a60" fontFamily="JetBrains Mono,monospace" fontSize="11">⑥ Augmented prompt</text>
          </g>

          {/* ===== LLM (external) ===== */}
          <g className={cls("animate-[rvFadeIn_0.5s_ease-out_both]")} style={a("3.6s", "0.5s")}>
            <rect x="618" y="265" width="200" height="115" rx="14" fill="#f2617a10" stroke="#f2617a40" strokeWidth="2" />
            <path d="M705 290 L705 298 L698 293 M705 298 L712 293" stroke="#f2617a" strokeWidth="1.5" strokeLinecap="round" fill="none" />
            <path d="M696 303 Q705 315 714 303" stroke="#f2617a80" strokeWidth="1.2" fill="none" />
            <text x="718" y="340" textAnchor="middle" fill="#f2617a" fontFamily="Inter,sans-serif" fontWeight="700" fontSize="18">LLM</text>
            <text x="718" y="362" textAnchor="middle" fill="#f2617a80" fontFamily="JetBrains Mono,monospace" fontSize="11">Generates answer</text>
          </g>

          {/* Arrow LLM → back to User */}
          <g className={cls("animate-[rvDrawArrow_0.6s_ease-out_both]")} style={a("4s", "0.6s")}>
            <path d="M822 322 L870 322 L870 22 L70 22 L70 105" fill="none" stroke="#06b6d435" strokeWidth="2" strokeDasharray="5 4" />
            <polygon points="64,105 70,118 76,105" fill="#06b6d460" />
            <text x="470" y="14" textAnchor="middle" fill="#06b6d460" fontFamily="JetBrains Mono,monospace" fontSize="11">⑦ Grounded response returned to user</text>
          </g>

          {/* Animated flow particles */}
          {!isAllSlides && (
            <>
              <circle r="4" fill="#06b6d4" opacity="0.6">
                <animateMotion dur="2s" repeatCount="indefinite" begin="1s" path="M145,175 L198,175" />
              </circle>
              <circle r="4" fill="#10b981" opacity="0.6">
                <animateMotion dur="2.5s" repeatCount="indefinite" begin="2s" path="M430,130 L613,130" />
              </circle>
              <circle r="4" fill="#10b981" opacity="0.5">
                <animateMotion dur="3s" repeatCount="indefinite" begin="3s" path="M718,215 L718,232 L417,232" />
              </circle>
              <circle r="4" fill="#f2617a" opacity="0.5">
                <animateMotion dur="2.5s" repeatCount="indefinite" begin="3.5s" path="M430,315 L613,315" />
              </circle>
              <circle r="4" fill="#06b6d4" opacity="0.5">
                <animateMotion dur="4s" repeatCount="indefinite" begin="4.5s" path="M822,322 L870,322 L870,22 L70,22 L70,105" />
              </circle>
            </>
          )}
        </svg>
      </div>

      <style>{`
        @keyframes rvFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes rvDrawArrow {
          from { opacity: 0; stroke-dashoffset: 40; }
          to { opacity: 1; stroke-dashoffset: 0; }
        }
      `}</style>
    </div>
  );
}
