import { integrationsData } from "../data";

const BrandIcon = ({ id }) => {
  switch (id) {
    case "figma":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="#18181B" strokeWidth="1.7">
          <path fill="#18181B" d="M8.5 2.5H12v6.3H8.5a3.15 3.15 0 1 1 0-6.3Z" />
          <path d="M12 2.5h3.5a3.15 3.15 0 1 1 0 6.3H12V2.5Z" />
          <circle cx="15.3" cy="12" r="3.1" fill="#18181B" />
          <path d="M8.5 8.8H12v6.3H8.5a3.15 3.15 0 1 1 0-6.3Z" />
          <path fill="#18181B" d="M8.5 15.1H12v3.15a3.15 3.15 0 1 1-3.5-3.15Z" />
        </svg>
      );

    case "photoshop":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5">
          <rect x="2" y="2" width="20" height="20" rx="4.5" fill="#18181B" />
          <path
            fill="#FFFFFF"
            d="M6.4 7.2h3.1c2 0 3.2 1.1 3.2 2.8 0 1.8-1.3 2.9-3.3 2.9H8.2v3.9H6.4V7.2Zm1.8 1.5v2.7h1.2c1 0 1.5-.5 1.5-1.3 0-.9-.5-1.4-1.5-1.4H8.2Zm7.8 2.1c1.1 0 2 .3 2.5.7l-.5 1.3c-.5-.3-1.2-.6-1.9-.6-.6 0-1 .2-1 .6 0 .4.4.6 1.3.9 1.4.5 2.2 1 2.2 2.2 0 1.3-1.1 2.2-2.8 2.2-1.1 0-2.1-.3-2.7-.8l.5-1.3c.6.4 1.4.7 2.2.7.7 0 1.1-.3 1.1-.7 0-.4-.3-.6-1.3-1-1.4-.5-2.1-1.1-2.1-2.1 0-1.2 1-2.1 2.5-2.1Z"
          />
        </svg>
      );

    case "illustrator":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5">
          <rect x="2" y="2" width="20" height="20" rx="4.5" fill="#18181B" />
          <path
            fill="#FFFFFF"
            d="M8.7 7.2h2l3.1 9.6h-1.9l-.7-2.2H8.1l-.7 2.2H5.6l3.1-9.6Zm1 2.1-.9 3.6h2.1l-1-3.6h-.2Zm6.4-2.3c.7 0 1.1.4 1.1 1s-.4 1-1.1 1-1.1-.4-1.1-1 .5-1 1.1-1Zm-.9 3.2H17v6.6h-1.8v-6.6Z"
          />
        </svg>
      );

    case "procreate":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#18181B" />
          <path
            fill="#FFFFFF"
            d="M6.2 17.8c1.5-4.3 4.8-8.7 11.4-11.4-.9 3.8-2.9 7.5-6.2 9.6-1.7 1.1-3.4 1.6-5.2 1.8Z"
          />
        </svg>
      );

    case "blender":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5">
          <path
            fill="#18181B"
            d="M12.7 4.2a1 1 0 0 0-1.3 1.5l2.5 2.1H7.5a1 1 0 1 0 0 2h3.1l-6.1 4.8a1 1 0 1 0 1.2 1.6l3.4-2.7a5.8 5.8 0 1 0 9.7-1.6c-.4-2.1-1.8-3.8-3.6-4.7l-2.5-3Zm1.8 6.8a3.4 3.4 0 1 1 0 6.8 3.4 3.4 0 0 1 0-6.8Z"
          />
          <circle cx="14.5" cy="14.4" r="1.75" fill="#18181B" />
        </svg>
      );

    case "framer":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="#18181B">
          <path d="M5 3h14v6h-7L5 3Z" />
          <path d="M5 9h7l7 6H5V9Z" opacity="0.82" />
          <path d="M5 15h7v6l-7-6Z" />
        </svg>
      );

    case "behance":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5">
          <rect x="2" y="2" width="20" height="20" rx="4.5" fill="#18181B" />
          <path
            fill="#FFFFFF"
            d="M5.2 7.5h3.9c1.6 0 2.6.8 2.6 2.1 0 .9-.5 1.5-1.2 1.8 1 .3 1.6 1 1.6 2.1 0 1.6-1.2 2.5-3 2.5H5.2V7.5Zm1.7 1.4v2h1.9c.7 0 1.1-.4 1.1-1s-.4-1-1.1-1H6.9Zm0 3.3v2.3h2.1c.8 0 1.3-.4 1.3-1.1 0-.8-.5-1.2-1.3-1.2H6.9Zm7.2-3.9h3.8v1.1h-3.8V8.3Zm1.9 1.6c2 0 3.2 1.3 3.2 3.3v.5h-4.7c.1.9.7 1.4 1.6 1.4.7 0 1.2-.3 1.5-.8l1.3.7c-.5 1-1.5 1.5-2.8 1.5-2 0-3.3-1.3-3.3-3.3s1.3-3.3 3.2-3.3Zm-1.5 2.6h3c-.1-.8-.6-1.3-1.5-1.3-.8 0-1.4.5-1.5 1.3Z"
          />
        </svg>
      );

    case "dribbble":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5">
          <circle cx="12" cy="12" r="9.5" fill="#18181B" />
          <path
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            d="M5.2 6.8c4.4 1.7 7.6 5.8 9.6 13.7M18.3 5.5c-2.6 3.2-6.8 5.1-15.2 5.2M21.2 13.2c-4.7-.8-9.2.6-13.2 6.1"
          />
        </svg>
      );

    case "pinterest":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5">
          <circle cx="12" cy="12" r="9.8" fill="#18181B" />
          <path
            fill="#FFFFFF"
            d="M12.3 6.2c-3.3 0-5 2.3-5 4.3 0 1.2.5 2.2 1.5 2.6.2.1.3 0 .4-.2l.3-1.1c0-.1 0-.2-.1-.3-.3-.4-.5-.9-.5-1.5 0-1.8 1.4-3.4 3.6-3.4 1.9 0 3 1.2 3 2.8 0 2.1-.9 3.8-2.3 3.8-.8 0-1.3-.6-1.1-1.4.2-.9.6-1.9.6-2.6 0-.6-.3-1.1-1-1.1-.8 0-1.5.8-1.5 1.9 0 .7.2 1.2.2 1.2l-1 4.1c-.3 1.1-.1 2.5 0 2.7h.2c.2-.3 1-1.3 1.3-2.4l.5-1.9c.3.6 1.2 1.1 2.1 1.1 2.7 0 4.6-2.5 4.6-5.8 0-2.5-2.1-4.8-5.8-4.8Z"
          />
        </svg>
      );

    case "canva":
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5">
          <circle cx="12" cy="12" r="9.8" fill="#18181B" />
          <path
            fill="#FFFFFF"
            d="M14.9 14.3c-.6.8-1.5 1.3-2.5 1.3-1.6 0-2.7-1.2-2.7-3.1 0-2.1 1.3-3.7 3-3.7.9 0 1.5.4 1.8 1.1.1.3.5.4.8.3.3-.1.5-.5.4-.8-.5-1.2-1.6-2-3-2-2.7 0-4.8 2.2-4.8 5.1 0 2.7 1.8 4.5 4.3 4.5 1.5 0 2.8-.7 3.7-1.9.2-.3.1-.7-.2-.9-.3-.2-.6-.1-.8.1Z"
          />
        </svg>
      );
  }
};

const LogoCarousel = ({ companies = integrationsData.companies }) => {
  const marqueeItems = [...companies, ...companies];

  return (
    <div className="relative w-full h-full flex items-center overflow-hidden bg-white select-none">
      {/* Crisp white edge fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 sm:w-12 bg-gradient-to-r from-white via-white/95 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 sm:w-12 bg-gradient-to-l from-white via-white/95 to-transparent"
      />

      <div className="day1-marquee-track items-center">
        {marqueeItems.map((company, index) => (
          <div
            key={`${company.id}-${index}`}
            className="group/logo inline-flex items-center gap-2.5 px-7 sm:px-9 py-2 cursor-pointer"
          >
            <span className="relative w-5 h-5 shrink-0 opacity-80 transition-all duration-300 group-hover/logo:opacity-100 group-hover/logo:scale-105">
              <BrandIcon id={company.id} />
            </span>
            <span className="text-sm font-medium text-zinc-800 group-hover/logo:text-zinc-950 transition-colors duration-300 whitespace-nowrap">
              {company.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LogoCarousel;
