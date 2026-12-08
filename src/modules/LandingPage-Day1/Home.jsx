import "./day1.css";
import Navbar from "./components/Navbar";
import CherryBlossomRail from "./components/CherryBlossomRail";
import HeroContent from "./components/HeroContent";
import PixelArtPanel from "./components/PixelArtPanel";
import IntegrationsHeader from "./components/IntegrationsHeader";
import PixelRevealEnd from "./components/PixelRevealEnd";
import LogoCarousel from "./components/LogoCarousel";

const GeminiVertex = ({ className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={`pointer-events-none absolute z-10 h-4 w-4 text-zinc-400 ${className}`}
  >
    <path d="M12 0C12 7.2 16.8 12 24 12C16.8 12 12 16.8 12 24C12 16.8 7.2 12 0 12C7.2 12 12 7.2 12 0Z" />
  </svg>
);

const Home = () => {
  return (
    <div className="w-full min-h-screen lg:h-screen bg-white flex flex-col overflow-x-hidden lg:overflow-hidden">
      {/* Row 1: Top Header Band */}
      <div className="flex h-16 sm:h-20 shrink-0 w-full border-b border-zinc-400">
        {/* Top-left rail cell: Hamburger menu icon (#35) */}
        <div className="relative w-14 sm:w-20 lg:w-24 shrink-0 border-r border-zinc-400 flex items-center justify-center">
          <button
            type="button"
            aria-label="Open menu"
            className="p-2.5 text-zinc-800 hover:text-zinc-950 hover:bg-zinc-100/80 rounded-md transition-colors cursor-pointer"
          >
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              aria-hidden="true"
              className="w-5 h-5"
            >
              <path d="M3.5 6h13M3.5 10h13M3.5 14h13" />
            </svg>
          </button>
          {/* Vertex 1: Left rail × Top horizontal line */}
          <GeminiVertex className="-right-[0.5px] -bottom-[0.5px] translate-x-1/2 translate-y-1/2" />
        </div>

        {/* Top navbar area */}
        <div className="flex-1 min-w-0">
          <Navbar />
        </div>
      </div>

      {/* Row 2: Main Middle Section — fills exact remaining viewport height with zero scrollbar */}
      <div className="flex flex-1 min-h-[360px] lg:min-h-0 w-full border-b border-zinc-400">
        {/* Middle-left rail cell: falling cherry blossom petals (#8) */}
        <div className="relative w-14 sm:w-20 lg:w-24 shrink-0 border-r border-zinc-400">
          <CherryBlossomRail />
          {/* Vertex 3: Left rail × Middle-bottom horizontal line */}
          <GeminiVertex className="-right-[0.5px] -bottom-[0.5px] translate-x-1/2 translate-y-1/2" />
        </div>

        {/* Main center canvas — lighter linear bottom-to-up gradient: Orange -> Pink -> Blue (#33 & #37) */}
        <div className="relative flex-1 min-w-0 overflow-hidden bg-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[60%]"
            style={{
              backgroundImage:
                "linear-gradient(to top, rgba(253, 186, 116, 0.44) 0%, rgba(249, 168, 212, 0.34) 36%, rgba(147, 197, 253, 0.28) 70%, rgba(255, 255, 255, 0) 100%)",
              WebkitMaskImage:
                "radial-gradient(95% 100% at 78% 100%, #000 38%, rgba(0, 0, 0, 0.5) 68%, transparent 100%)",
              maskImage:
                "radial-gradient(95% 100% at 78% 100%, #000 38%, rgba(0, 0, 0, 0.5) 68%, transparent 100%)",
            }}
          />
          <HeroContent />
        </div>

        {/* Right column: Interactive Monochrome Pixel Art Animation */}
        <div className="relative w-28 sm:w-56 lg:w-72 xl:w-80 shrink-0 border-l border-zinc-400">
          {/* Vertex 2: Right column line × Top horizontal line */}
          <GeminiVertex className="-top-[0.5px] -left-[0.5px] -translate-x-1/2 -translate-y-1/2" />
          {/* Vertex 4: Right column line × Middle-bottom horizontal line */}
          <GeminiVertex className="-bottom-[0.5px] -left-[0.5px] -translate-x-1/2 translate-y-1/2" />
          <PixelArtPanel />
        </div>
      </div>

      {/* Row 3 & 4: Bottom Section (Unbroken Left Rail + Two Stacked Horizontal Strips) */}
      <div className="flex shrink-0 w-full">
        {/* Bottom-left rail cell (spans both strips without horizontal cut) */}
        <div className="w-14 sm:w-20 lg:w-24 shrink-0 border-r border-zinc-400" />

        {/* Two stacked horizontal rows starting from the left rail */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* Upper Bottom Row: Compact Integrations Heading/CTA + Bordered Pixel-Reveal Box (#3) */}
          <div className="relative min-h-[100px] sm:min-h-[112px] w-full border-b border-zinc-400 flex flex-col md:flex-row">
            {/* Vertex 5: Left rail × Lower horizontal divider */}
            <GeminiVertex className="-bottom-[0.5px] -left-[0.5px] -translate-x-1/2 translate-y-1/2" />

            <div className="flex-1 min-w-0">
              <IntegrationsHeader />
            </div>

            {/* Separate Bordered Component at Far End (#12 & #17) */}
            <div className="relative w-full md:w-64 lg:w-72 xl:w-80 shrink-0 border-t md:border-t-0 md:border-l border-zinc-400">
              <GeminiVertex className="hidden md:block -bottom-[0.5px] -left-[0.5px] -translate-x-1/2 translate-y-1/2" />
              <PixelRevealEnd />
            </div>
          </div>

          {/* Lower Bottom Row: Compact Moving Company Logo Carousel (#3) */}
          <div className="h-14 sm:h-16 w-full">
            <LogoCarousel />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
