import { useState, useCallback } from "react";

const base = import.meta.env.BASE_URL;
const isAllSlides = typeof window !== "undefined" && window.location.pathname.endsWith("/allslides");

type Panel = null | "client" | "server" | "why" | "jsonrpc";
type ServerTab = "resources" | "tools" | "prompts";

const clients = [
  { name: "Windsurf IDE", icon: "M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" },
  { name: "Cursor", icon: "M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" },
  { name: "Claude Desktop", icon: "M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" },
  { name: "Custom Agent", icon: "M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" },
];

const serverTabs: { id: ServerTab; name: string; desc: string; icon: string; examples: { text: string; color: string }[] }[] = [
  {
    id: "resources", name: "Resources", desc: "Where MCP reads context from",
    icon: "M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75",
    examples: [
      { text: "postgres://db", color: "#10b981" },
      { text: "file:///logs/app.log", color: "#f2617a" },
      { text: "api://users", color: "#06b6d4" },
    ],
  },
  {
    id: "tools", name: "Tools", desc: "Functions the MCP can run",
    icon: "M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5",
    examples: [
      { text: "calculator.add(a,b)", color: "#10b981" },
      { text: "git.commit(msg)", color: "#f2617a" },
      { text: "weather.get(city)", color: "#06b6d4" },
    ],
  },
  {
    id: "prompts", name: "Prompts", desc: "Reusable instructions for the LLM",
    icon: "M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25",
    examples: [
      { text: "summarize(text)", color: "#10b981" },
      { text: "review_code(diff)", color: "#f2617a" },
      { text: "translate(lang)", color: "#06b6d4" },
    ],
  },
];

const whyCards = [
  { title: "Standardized Protocol", desc: "One JSON-RPC contract every host and MCP server can speak.", icon: "M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418", color: "#7c3aed" },
  { title: "Model Agnostic", desc: "Attach any capable model without changing your MCP server.", icon: "M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75", color: "#06b6d4" },
  { title: "Secure by Design", desc: "Hosts stay in control of access, data, and actions.", icon: "M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z", color: "#10b981" },
];

export default function MCPSlide() {
  const [activePanel, setActivePanel] = useState<Panel>(null);
  const [serverTab, setServerTab] = useState<ServerTab>("resources");

  const closePanel = useCallback(() => { setActivePanel(null); }, []);

  const open = (p: Panel) => () => { setActivePanel(activePanel === p ? null : p); };

  return (
    <div data-interactive className="relative w-screen h-screen overflow-hidden bg-bg">
      <div className="absolute inset-0 opacity-10 [background:radial-gradient(circle_at_30%_40%,rgba(124,58,237,0.3),transparent_50%),radial-gradient(circle_at_70%_60%,rgba(6,182,212,0.2),transparent_45%)]" />

      <div className="absolute top-[3vh] left-[4vw] z-20">
        <div className={`rounded-lg border border-primary/20 bg-surface/60 backdrop-blur-sm px-[1.5vw] py-[1.2vh] ${isAllSlides ? "" : "animate-pulse"}`} style={isAllSlides ? {} : { animationDuration: "3s" }}>
          <img src={`${base}thoughtworks-logo-white.svg`} crossOrigin="anonymous" className="h-[3vh] w-auto opacity-90" alt="Thoughtworks" />
          <p className="font-mono text-[0.85vw] tracking-[0.12em] text-primary/70 mt-[0.6vh] uppercase">Design Engineering AI</p>
        </div>
      </div>

      <div className="relative flex h-full flex-col items-center justify-center px-[6vw]">
        <div className="w-full max-w-[78vw]">
          <div className="text-center mb-[3vh]">
            <div className="flex items-center justify-center gap-[0.8vw] mb-[1vh]">
              <div className="h-[0.4vh] w-[2vw] bg-[#7c3aed]" />
              <span className="font-mono text-[0.9vw] tracking-[0.15em] text-[#7c3aed]/80 uppercase">12 / MCP</span>
              <div className="h-[0.4vh] w-[2vw] bg-[#7c3aed]" />
            </div>
            <h2 className="font-display text-[3.5vw] font-bold tracking-tight text-white leading-[1.1]">
              MCP Architecture
            </h2>
            <p className="font-body text-[1.1vw] text-text/40 mt-[0.5vh]">Model Context Protocol</p>
          </div>

          <div className="flex items-center justify-center gap-[2vw] mb-[4vh]">
            <div
              data-mcp-trigger
              onClick={open("client")}
              className="w-[22vw] h-[22vh] rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm flex flex-col items-center justify-center gap-[1.5vh] cursor-pointer transition-all hover:border-[#7c3aed]/40 hover:bg-[#7c3aed]/[0.04] hover:shadow-[0_0_15px_rgba(124,58,237,0.2)]"
            >
              <div className="w-[4vw] h-[4vw] rounded-xl bg-[#7c3aed]/15 flex items-center justify-center">
                <svg className="w-[2vw] h-[2vw] text-[#7c3aed]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
                </svg>
              </div>
              <span className="font-display text-[1.5vw] font-bold text-white">MCP Client</span>
              <span className="font-mono text-[0.7vw] text-text/30">Click to explore examples</span>
            </div>

            <div className="flex flex-col items-center gap-[0.5vh]">
              <svg className="w-[10vw] h-[2vh]" viewBox="0 0 200 20">
                <defs>
                  <marker id="mcpA" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                    <path d="M0,0 L6,3 L0,6" fill="none" stroke="rgba(6,182,212,0.6)" strokeWidth="1" />
                  </marker>
                </defs>
                <line x1="5" y1="8" x2="190" y2="8" stroke="rgba(6,182,212,0.4)" strokeWidth="1.5" markerEnd="url(#mcpA)" />
              </svg>
              <div data-mcp-trigger onClick={open("jsonrpc")} className="rounded-full border border-primary/30 bg-bg px-[1vw] py-[0.4vh] flex items-center gap-[0.4vw] cursor-pointer transition-all hover:border-primary/50 hover:bg-primary/5 hover:shadow-[0_0_15px_rgba(6,182,212,0.2)]">
                <div className="w-[0.4vw] h-[0.4vw] rounded-full bg-primary" />
                <span className="font-mono text-[0.7vw] text-primary/70">JSON-RPC</span>
              </div>
              <svg className="w-[10vw] h-[2vh]" viewBox="0 0 200 20">
                <line x1="190" y1="12" x2="5" y2="12" stroke="rgba(6,182,212,0.3)" strokeWidth="1.5" markerEnd="url(#mcpA)" />
              </svg>
            </div>

            <div
              data-mcp-trigger
              onClick={open("server")}
              className="w-[22vw] h-[22vh] rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm flex flex-col items-center justify-center gap-[1.5vh] cursor-pointer transition-all hover:border-[#7c3aed]/40 hover:bg-[#7c3aed]/[0.04] hover:shadow-[0_0_15px_rgba(124,58,237,0.2)]"
            >
              <div className="w-[4vw] h-[4vw] rounded-xl bg-[#7c3aed]/15 flex items-center justify-center">
                <svg className="w-[2vw] h-[2vw] text-[#7c3aed]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75" />
                </svg>
              </div>
              <span className="font-display text-[1.5vw] font-bold text-white">MCP Server</span>
              <span className="font-mono text-[0.7vw] text-text/30">Click to explore capabilities</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-[1.5vw]">
            {whyCards.map((w, i) => (
              <div
                key={i}
                data-mcp-trigger
                onClick={open("why")}
                className="rounded-xl border px-[1.5vw] py-[1vh] flex items-center gap-[0.7vw] cursor-pointer transition-all hover:border-opacity-40 hover:shadow-[0_0_15px_rgba(255,255,255,0.06)]"
                style={{ borderColor: `${w.color}25`, background: `${w.color}08` }}
              >
                <div className="w-[2vw] h-[2vw] rounded-full flex items-center justify-center" style={{ background: `${w.color}20` }}>
                  <svg className="w-[1vw] h-[1vw]" style={{ color: w.color }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d={w.icon} />
                  </svg>
                </div>
                <span className="font-display text-[0.9vw] font-semibold text-white/80">{w.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {activePanel && (
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] z-30 flex items-center justify-center" style={{ animation: "mcpOverlayIn 0.2s ease-out" }} onClick={closePanel}>
          <div className="w-[40vw] rounded-2xl border border-white/15 bg-[#141414] shadow-2xl p-[2.5vw]" style={{ animation: "mcpPanelIn 0.25s ease-out" }} onClick={(e) => e.stopPropagation()}>
            {activePanel === "client" && (
              <>
                <div className="flex items-center justify-between mb-[2.5vh]">
                  <h3 className="font-display text-[1.8vw] font-bold text-[#7c3aed]">MCP Client</h3>
                  <button onClick={closePanel} className="w-[2vw] h-[2vw] rounded-lg bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                    <svg className="w-[1vw] h-[1vw] text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-[1vw]">
                  {clients.map((c, i) => (
                    <div key={i} className="rounded-xl border border-white/10 bg-white/[0.03] px-[1.2vw] py-[1.2vh] flex items-center gap-[0.8vw]">
                      <div className="w-[2vw] h-[2vw] rounded-lg bg-[#7c3aed]/15 flex items-center justify-center shrink-0">
                        <svg className="w-[1vw] h-[1vw] text-[#7c3aed]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d={c.icon} /></svg>
                      </div>
                      <span className="font-display text-[0.9vw] font-semibold text-white/80">{c.name}</span>
                    </div>
                  ))}
                </div>
              </>
            )}

            {activePanel === "server" && (
              <>
                <div className="flex items-center justify-between mb-[2vh]">
                  <h3 className="font-display text-[1.8vw] font-bold text-[#7c3aed]">MCP Server</h3>
                  <button onClick={closePanel} className="w-[2vw] h-[2vw] rounded-lg bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                    <svg className="w-[1vw] h-[1vw] text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-[0.8vw] mb-[2vh]">
                  {serverTabs.map((t) => (
                    <div
                      key={t.id}
                      onClick={(e) => { e.stopPropagation(); setServerTab(t.id); }}
                      className={`rounded-xl border p-[1vw] cursor-pointer transition-all ${serverTab === t.id ? "border-[#7c3aed]/50 bg-[#7c3aed]/10" : "border-white/8 bg-white/[0.02] hover:border-white/15 hover:shadow-[0_0_15px_rgba(255,255,255,0.06)]"}`}
                    >
                      <div className="w-[1.8vw] h-[1.8vw] rounded-lg bg-white/5 flex items-center justify-center mb-[0.8vh]">
                        <svg className="w-[0.9vw] h-[0.9vw] text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d={t.icon} /></svg>
                      </div>
                      <p className="font-display text-[0.9vw] font-bold text-white/90">{t.name}</p>
                      <p className="font-body text-[0.65vw] text-text/40 mt-[0.3vh]">{t.desc}</p>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl border border-white/8 bg-white/[0.02] p-[1.2vw]">
                  {(() => {
                    const tab = serverTabs.find(t => t.id === serverTab);
                    if (!tab) return null;
                    return (
                      <div className="flex items-center justify-center gap-[1vw]">
                        {tab.examples.map((ex, i) => (
                          <div key={i} className="rounded-lg border px-[1vw] py-[0.6vh]" style={{ borderColor: `${ex.color}30`, background: `${ex.color}08` }}>
                            <span className="font-mono text-[0.8vw] font-semibold" style={{ color: ex.color }}>{ex.text}</span>
                          </div>
                        ))}
                      </div>
                    );
                  })()}
                </div>
              </>
            )}

            {activePanel === "jsonrpc" && (
              <>
                <div className="flex items-center justify-between mb-[2vh]">
                  <div className="flex items-center gap-[0.8vw]">
                    <div className="w-[3vw] h-[3vw] rounded-xl bg-[#7c3aed]/15 flex items-center justify-center">
                      <svg className="w-[1.5vw] h-[1.5vw] text-[#7c3aed]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" /></svg>
                    </div>
                    <div>
                      <h3 className="font-display text-[1.8vw] font-bold text-white">JSON-RPC</h3>
                      <p className="font-body text-[0.75vw] text-text/40">The language MCP clients and servers use to talk</p>
                    </div>
                  </div>
                  <button onClick={closePanel} className="w-[2vw] h-[2vw] rounded-lg bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                    <svg className="w-[1vw] h-[1vw] text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
                </div>
                <div className="space-y-[1.5vh]">
                  <p className="font-body text-[0.85vw] text-text/70 leading-relaxed">
                    You can think of JSON-RPC as a very simple messaging protocol. The MCP client sends a small JSON message like "please run this tool with these inputs", and the MCP server replies with another JSON message containing the result.
                  </p>
                  <p className="font-body text-[0.85vw] text-text/70 leading-relaxed">
                    It's like a shared language both sides agree on so there is no confusion. One side asks a question in a fixed format, the other side answers in the same format. Because it is standardized, any IDE or app that speaks JSON-RPC can plug into any MCP server.
                  </p>
                  <div className="rounded-xl border border-white/8 bg-white/[0.03] p-[1.2vw] mt-[1vh]">
                    <p className="font-mono text-[0.7vw] text-text/40 mb-[1vh]">Example (simplified)</p>
                    <div className="space-y-[0.6vh]">
                      <p className="font-mono text-[0.75vw]">
                        <span className="text-[#10b981]">Client</span>
                        <span className="text-text/30"> → </span>
                        <span className="text-text/60">{`{"method": "tools/call", "params": {"name": "fix_sonar_issue"}}`}</span>
                      </p>
                      <p className="font-mono text-[0.75vw]">
                        <span className="text-[#7c3aed]">Server</span>
                        <span className="text-text/30"> → </span>
                        <span className="text-text/60">{`{"result": {"status": "ok", "patch": "..."}}`}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </>
            )}

            {activePanel === "why" && (
              <>
                <div className="flex items-center justify-between mb-[2.5vh]">
                  <h3 className="font-display text-[1.8vw] font-bold text-white">Why MCP?</h3>
                  <button onClick={closePanel} className="w-[2vw] h-[2vw] rounded-lg bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                    <svg className="w-[1vw] h-[1vw] text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-[1vw]">
                  {whyCards.map((w, i) => (
                    <div key={i} className="rounded-xl border p-[1.2vw]" style={{ borderColor: `${w.color}25`, background: `${w.color}06` }}>
                      <div className="w-[2.2vw] h-[2.2vw] rounded-full flex items-center justify-center mb-[1vh]" style={{ background: `${w.color}20` }}>
                        <svg className="w-[1.1vw] h-[1.1vw]" style={{ color: w.color }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d={w.icon} /></svg>
                      </div>
                      <p className="font-display text-[0.95vw] font-bold text-white/90 mb-[0.5vh]">{w.title}</p>
                      <p className="font-body text-[0.7vw] text-text/50 leading-relaxed">{w.desc}</p>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      <style>{`
        @keyframes mcpOverlayIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes mcpPanelIn {
          from { opacity: 0; transform: scale(0.95) translateY(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </div>
  );
}
