import { AVAILABLE_ON } from "@/data/site";
import { AmazonMark, FlipkartMark, BlinkitMark, SwiggyMark } from "@/components/BrandMarks";
import { ArrowUpRight } from "lucide-react";

const MARK_MAP = {
  Amazon: AmazonMark,
  Flipkart: FlipkartMark,
  Blinkit: BlinkitMark,
  "Swiggy Instamart": SwiggyMark,
};

const BG_MAP = {
  Amazon: "bg-[#FFF6E5] hover:bg-[#FFEBC2]",
  Flipkart: "bg-[#E7EFFD] hover:bg-[#D6E2FB]",
  Blinkit: "bg-[#FEF5D6] hover:bg-[#FCEDB7]",
  "Swiggy Instamart": "bg-[#FFEDDA] hover:bg-[#FFDFBA]",
};

const ACCENT_MAP = {
  Amazon: "text-[#FF9900]",
  Flipkart: "text-[#2874F0]",
  Blinkit: "text-[#1F3D2F]",
  "Swiggy Instamart": "text-[#FC8019]",
};

const AvailableOn = () => {
  return (
    <section data-testid="available-on-section" className="py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-6xl mx-auto text-center">
        <span className="text-xs uppercase tracking-[0.3em] text-[#E07A3C] font-medium">
          Available On
        </span>
        <h2 className="mt-4 font-heading text-4xl md:text-5xl font-light text-[#1F3D2F] tracking-tight">
          Shop Pawmino on your favourite store.
        </h2>
        <p className="mt-5 text-[#1F3D2F]/70 max-w-2xl mx-auto leading-relaxed">
          Pawmino products are sold exclusively through trusted marketplaces — so you get verified
          quality, easy returns and reliable delivery, every time.
        </p>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {AVAILABLE_ON.map((m) => {
            const Mark = MARK_MAP[m.name];
            const isSoon = m.status === "soon";
            const Wrapper = isSoon ? "div" : "a";
            const wrapperProps = isSoon
              ? { "data-testid": `marketplace-card-${m.name.toLowerCase().replace(/\s+/g, "-")}-soon` }
              : {
                  href: m.url,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  "data-testid": `marketplace-card-${m.name.toLowerCase().replace(/\s+/g, "-")}`,
                };

            return (
              <Wrapper
                key={m.name}
                {...wrapperProps}
                className={`group block text-left rounded-3xl p-6 transition-all duration-300 ${BG_MAP[m.name]} ${
                  isSoon ? "cursor-not-allowed opacity-90" : "hover:-translate-y-1 cursor-pointer"
                }`}
              >
                <div className="flex items-center justify-between mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center">
                    {Mark ? <Mark size={26} /> : null}
                  </div>
                  {!isSoon && (
                    <ArrowUpRight
                      size={18}
                      className="text-[#1F3D2F]/40 group-hover:text-[#1F3D2F] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    />
                  )}
                </div>
                <p className={`text-xs uppercase tracking-[0.22em] font-semibold ${ACCENT_MAP[m.name]}`}>
                  {isSoon ? "Coming Soon" : "Live now"}
                </p>
                <p className="mt-1 font-heading text-xl text-[#1F3D2F]">{m.name}</p>
                <p className="mt-2 text-sm text-[#1F3D2F]/65">
                  {isSoon ? "Launching shortly on this marketplace." : `Shop Pawmino on ${m.name}.`}
                </p>
              </Wrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AvailableOn;
