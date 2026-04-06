import { useNavigate, useLocation } from "react-router-dom";
import { slides } from "@/slideLoader";

function getSlideIndex(pathname: string): number {
  const match = pathname.match(/^\/slide(\d+)$/);
  if (!match) return -1;
  const position = parseInt(match[1], 10);
  return slides.findIndex((s) => s.position === position);
}

export default function SlideNavigator({ navigationDisabled = false }: { navigationDisabled?: boolean }) {
  const navigate = useNavigate();
  const location = useLocation();
  const currentIndex = getSlideIndex(location.pathname);

  if (currentIndex <= 0 || navigationDisabled) return null;

  const isFirst = currentIndex === 0;
  const isLast = currentIndex === slides.length - 1;
  const currentPosition = slides[currentIndex]?.position ?? 0;
  const totalSlides = slides.length;

  return (
    <div
      data-interactive
      className="fixed bottom-[2.5vh] left-1/2 -translate-x-1/2 z-50 flex items-center gap-[1.2vw]"
    >
      <button
        onClick={(e) => {
          e.stopPropagation();
          if (!isFirst) navigate(`/slide${slides[currentIndex - 1].position}`);
        }}
        disabled={isFirst}
        className="w-[3vw] h-[3vw] rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-md flex items-center justify-center transition-all hover:border-primary/40 hover:bg-primary/10 hover:shadow-[0_0_12px_rgba(6,182,212,0.25)] disabled:opacity-20 disabled:cursor-not-allowed"
      >
        <svg className="w-[1.2vw] h-[1.2vw] text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
      </button>

      <div className="flex items-center gap-[0.6vw] px-[1.2vw] py-[0.6vh] rounded-full border border-white/8 bg-white/[0.03] backdrop-blur-md">
        <span className="font-mono text-[0.75vw] text-primary/80 tabular-nums">{String(currentPosition).padStart(2, "0")}</span>
        <span className="font-mono text-[0.65vw] text-white/25">/</span>
        <span className="font-mono text-[0.75vw] text-white/35 tabular-nums">{String(totalSlides).padStart(2, "0")}</span>
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          if (!isLast) navigate(`/slide${slides[currentIndex + 1].position}`);
        }}
        disabled={isLast}
        className="w-[3vw] h-[3vw] rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-md flex items-center justify-center transition-all hover:border-primary/40 hover:bg-primary/10 hover:shadow-[0_0_12px_rgba(6,182,212,0.25)] disabled:opacity-20 disabled:cursor-not-allowed"
      >
        <svg className="w-[1.2vw] h-[1.2vw] text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
      </button>
    </div>
  );
}
