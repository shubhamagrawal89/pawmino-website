import { AmazonMark, FlipkartMark, BlinkitMark, SwiggyMark } from "@/components/BrandMarks";

// Marketplace branded buttons. Status: 'live' or 'soon'
const MARKS = {
  Amazon: AmazonMark,
  Flipkart: FlipkartMark,
  Blinkit: BlinkitMark,
  "Swiggy Instamart": SwiggyMark,
};

const STYLES = {
  Amazon: "bg-[#FF9900] hover:bg-[#e98c00] text-[#131A22]",
  Flipkart: "bg-[#2874F0] hover:bg-[#1f63d3] text-white",
  Blinkit: "bg-[#F8CB46] hover:bg-[#f0c238] text-[#1F3D2F]",
  "Swiggy Instamart": "bg-[#FC8019] hover:bg-[#e8731a] text-white",
};

const MarketplaceButton = ({ name, status = "live", url = "#", size = "md", testid, label }) => {
  const isSoon = status === "soon";
  const Mark = MARKS[name];

  const base =
    "inline-flex items-center justify-center gap-2.5 rounded-full font-medium transition-all duration-300";
  const sizing =
    size === "lg"
      ? "px-7 py-3.5 text-base"
      : size === "sm"
        ? "px-4 py-2 text-sm"
        : "px-5 py-2.5 text-sm";

  if (isSoon) {
    return (
      <span
        data-testid={testid || `marketplace-${name.toLowerCase().replace(/\s+/g, "-")}-soon`}
        className={`${base} ${sizing} bg-[#E8DFCB] text-[#1F3D2F]/70 cursor-not-allowed`}
      >
        {Mark ? <Mark size={size === "lg" ? 20 : 16} /> : null}
        <span>{name} · Coming Soon</span>
      </span>
    );
  }

  const cls = STYLES[name] || "bg-[#1F3D2F] text-[#FAF5EC] hover:bg-[#1F3D2F]/90";

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      data-testid={testid || `marketplace-${name.toLowerCase().replace(/\s+/g, "-")}-link`}
      className={`${base} ${sizing} ${cls} shadow-[0_8px_24px_rgb(0,0,0,0.06)] hover:shadow-[0_14px_30px_rgb(0,0,0,0.12)] hover:-translate-y-0.5`}
    >
      {Mark ? <Mark size={size === "lg" ? 20 : 16} /> : null}
      <span>{label || `Buy on ${name}`}</span>
    </a>
  );
};

export default MarketplaceButton;
