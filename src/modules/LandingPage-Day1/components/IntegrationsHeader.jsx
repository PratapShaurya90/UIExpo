import { integrationsData } from "../data";

const IntegrationsHeader = ({ data = integrationsData }) => {
  return (
    <div className="relative w-full h-full overflow-hidden flex flex-col sm:flex-row sm:items-end justify-between gap-3 px-6 sm:px-10 lg:px-12 py-4 sm:py-5">
      {/* Lighter matching linear top-to-bottom continuation: Orange -> Pink -> transparent (#31 & #37) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 sm:h-32"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, rgba(253, 186, 116, 0.36) 0%, rgba(249, 168, 212, 0.24) 48%, rgba(255, 255, 255, 0) 100%)",
          WebkitMaskImage:
            "radial-gradient(95% 100% at 78% 0%, #000 36%, rgba(0, 0, 0, 0.45) 68%, transparent 100%)",
          maskImage:
            "radial-gradient(95% 100% at 78% 0%, #000 36%, rgba(0, 0, 0, 0.45) 68%, transparent 100%)",
        }}
      />

      {/* Anthropic Claude editorial serif with bolder primary line (#27) */}
      <h2 className="relative z-10 day1-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] tracking-[-0.018em]">
        <span className="block font-semibold text-[#1F1E1C]">{data.headingTop}</span>
        <span className="block font-semibold text-[#73726C]">{data.headingBottom}</span>
      </h2>

      {/* Bold CTA with animated sliding underline + moving diagonal arrow */}
      <a
        href={data.actionHref}
        className="group relative inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-zinc-900 hover:text-zinc-950 transition-colors self-start sm:self-end pb-1"
      >
        <span className="relative after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-[1.5px] after:w-0 after:bg-zinc-950 after:transition-all after:duration-300 group-hover:after:w-full">
          {data.actionLabel}
        </span>
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="w-3.5 h-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-1"
        >
          <path d="M4.5 11.5L11.5 4.5M5.5 4.5h6v6" />
        </svg>
      </a>
    </div>
  );
};

export default IntegrationsHeader;
