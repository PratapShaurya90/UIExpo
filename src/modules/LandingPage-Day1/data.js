export const navbarData = {
  brand: "Dexterity AI",
  links: [
    { label: "Product", href: "#product", hasDropdown: true },
    { label: "Resources", href: "#resources", hasDropdown: true },
    { label: "Customers", href: "#customers", hasDropdown: false },
    { label: "Community", href: "#community", hasDropdown: true },
    { label: "Pricing", href: "#pricing", hasDropdown: false },
    { label: "Connect", href: "#connect", hasDropdown: false },
  ],
  secondaryAction: {
    label: "Login",
    href: "#login",
  },
  primaryAction: {
    label: "Explore now",
    href: "#explore",
  },
};

export const heroData = {
  line1: "Turn Your Craft to Images and Video",
  line2: "AI for Artists",
  subline:
    "Transform raw sketches and creative direction into studio-grade images and video while keeping your style in control.",
  primaryCta: { label: "Explore the work", href: "#work" },
  secondaryCta: { label: "Go to your dashboard", href: "#dashboard" },
};

export const integrationsData = {
  headingTop: "Connected to",
  headingBottom: "your next move.",
  actionLabel: "All integrations",
  actionHref: "#integrations",
  artistFeatures: [
    {
      title: "Artists can chat to paint",
      sub: "Direct brush strokes, light, and palettes in plain words.",
      // Bottom-to-top cyan -> teal -> warm yellow pigment mixture
      gradient: "linear-gradient(to top, #0284C7 0%, #0D9488 52%, #EAB308 100%)",
      pixelColors: ["#0369A1", "#0D9488", "#FACC15"],
    },
    {
      title: "Draw rough, bloom detail",
      sub: "Turn loose gesture sketches into textured illustrations.",
      // Bottom-to-top deep indigo -> magenta -> warm amber mixture
      gradient: "linear-gradient(to top, #3730A3 0%, #DB2777 54%, #F59E0B 100%)",
      pixelColors: ["#312E81", "#DB2777", "#FBBF24"],
    },
    {
      title: "Mix infinite color worlds",
      sub: "Blend cyan, ochre, and custom pigments on live layers.",
      // Bottom-to-top emerald -> cyan -> sunlit lime-yellow mixture
      gradient: "linear-gradient(to top, #065F46 0%, #0891B2 52%, #CA8A04 100%)",
      pixelColors: ["#064E3B", "#06B6D4", "#FDE047"],
    },
    {
      title: "Co-create without losing style",
      sub: "Train private palettes built around your own brushwork.",
      // Bottom-to-top violet -> coralcrimson -> golden yellow mixture
      gradient: "linear-gradient(to top, #5B21B6 0%, #E11D48 54%, #EA580C 100%)",
      pixelColors: ["#4C1D95", "#F43F5E", "#FB923C"],
    },
  ],
  companies: [
    { id: "figma", name: "Figma" },
    { id: "photoshop", name: "Adobe Photoshop" },
    { id: "illustrator", name: "Adobe Illustrator" },
    { id: "procreate", name: "Procreate" },
    { id: "blender", name: "Blender" },
    { id: "framer", name: "Framer" },
    { id: "behance", name: "Behance" },
    { id: "dribbble", name: "Dribbble" },
    { id: "pinterest", name: "Pinterest" },
    { id: "canva", name: "Canva" },
  ],
};
