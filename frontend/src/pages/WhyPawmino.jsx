import { Sparkles, ShieldCheck, PawPrint, Feather, HeartHandshake, Award, Recycle, ThumbsUp } from "lucide-react";
import AvailableOn from "@/components/AvailableOn";
import { WHY_PAWMINO } from "@/data/site";

const iconMap = { Sparkles, ShieldCheck, PawPrint, Feather, HeartHandshake };

const WhyPawmino = () => {
  return (
    <div data-testid="why-pawmino-page">
      <section className="px-6 md:px-12 pt-16 md:pt-24 pb-12">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-[#E07A3C] font-medium">Why Pawmino</span>
          <h1 className="mt-4 font-heading text-5xl md:text-6xl font-light tracking-tight text-[#1F3D2F]">
            Built around pets.<br />
            <span className="italic font-extralight">Loved by their people.</span>
          </h1>
          <p className="mt-6 text-lg text-[#1F3D2F]/75 leading-relaxed">
            Five quiet reasons pet parents across India are choosing Pawmino.
          </p>
        </div>
      </section>

      <section className="px-6 md:px-12 py-16 md:py-24">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
          {WHY_PAWMINO.map((item, i) => {
            const Icon = iconMap[item.icon] || PawPrint;
            return (
              <div key={item.title} data-testid={`why-page-card-${i}`} className="bg-white rounded-3xl p-10 soft-shadow soft-shadow-hover">
                <div className="w-14 h-14 rounded-full bg-[#E8DFCB] flex items-center justify-center">
                  <Icon size={24} className="text-[#1F3D2F]" />
                </div>
                <h2 className="mt-6 font-heading text-2xl text-[#1F3D2F]">{item.title}</h2>
                <p className="mt-3 text-[#1F3D2F]/70 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="px-6 md:px-12 py-16 md:py-24 bg-[#F3EBD8]/40">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-light tracking-tight text-[#1F3D2F]">
            What goes into every Pawmino product.
          </h2>
          <div className="mt-14 grid sm:grid-cols-2 md:grid-cols-4 gap-6 text-left">
            {[
              { icon: Award, title: "Premium materials", desc: "Aluminium, food-grade silicone, BPA-free plastics." },
              { icon: Recycle, title: "Built to last", desc: "Designed for years of daily use." },
              { icon: ShieldCheck, title: "Independently tested", desc: "Safety-tested for pets and families." },
              { icon: ThumbsUp, title: "Backed by warranty", desc: "Every product comes with manufacturer support." },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white rounded-3xl p-6 soft-shadow">
                <Icon size={22} className="text-[#E07A3C]" />
                <h3 className="mt-4 font-heading text-lg text-[#1F3D2F]">{title}</h3>
                <p className="mt-2 text-sm text-[#1F3D2F]/70 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AvailableOn />
    </div>
  );
};

export default WhyPawmino;
