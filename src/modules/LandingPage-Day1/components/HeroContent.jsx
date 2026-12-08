import { heroData } from "../data";

const HeroContent = ({ data = heroData }) => {
  return (
    <div className="relative z-10 h-full w-full flex flex-col justify-center items-start text-left px-6 sm:px-10 lg:px-14 py-8">
      <div className="max-w-4xl">
        {/* Two-line left-aligned bold headline: exact Plus Jakarta Sans 72px / 700 / 75.6px / rgb(0,0,0) */}
        <h1
          className="day1-jakarta tracking-[-0.03em]"
          style={{
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontSize: "72px",
            fontWeight: 700,
            lineHeight: "75.6px",
            color: "rgb(0, 0, 0)",
          }}
        >
          <span className="block">{data.line1 ?? data.catchyLine}</span>
          <span className="block">{data.line2 ?? data.eyebrow}</span>
        </h1>

        {/* Small crisp subline */}
        <p className="day1-inter mt-5 max-w-md text-sm sm:text-[15px] leading-relaxed font-normal text-zinc-600">
          {data.subline ?? data.description}
        </p>

        {/* Two sharp modern CTA buttons: solid black + faded glassy */}
        <div className="day1-inter mt-8 flex flex-wrap items-center gap-3">
          <a
            href={data.primaryCta.href}
            className="group inline-flex items-center gap-2 rounded-md bg-black px-5 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800 transition-colors"
          >
            <span>{data.primaryCta.label}</span>
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="w-3.5 h-3.5 text-zinc-300 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white"
            >
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>

          <a
            href={data.secondaryCta.href}
            className="inline-flex items-center rounded-md border border-zinc-300/80 bg-white/45 px-5 py-2.5 text-sm font-medium text-zinc-700 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] hover:bg-white/75 hover:text-black hover:border-zinc-400 transition-colors"
          >
            {data.secondaryCta.label}
          </a>
        </div>
      </div>
    </div>
  );
};

export default HeroContent;
