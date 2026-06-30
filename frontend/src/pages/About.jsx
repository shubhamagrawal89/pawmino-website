import { Link } from "react-router-dom";
import { ArrowRight, Leaf, Heart, Sparkles } from "lucide-react";
import AvailableOn from "@/components/AvailableOn";

const About = () => {
  return (
    <div data-testid="about-page">
      <section className="px-6 md:px-12 pt-16 md:pt-24 pb-12">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-[#E07A3C] font-medium">Our Story</span>
          <h1 className="mt-4 font-heading text-5xl md:text-6xl font-light tracking-tight text-[#1F3D2F] text-balance">
            Pet care, <span className="italic font-extralight">beautifully reimagined.</span>
          </h1>
          <p className="mt-8 text-lg md:text-xl text-[#1F3D2F]/75 leading-relaxed">
            Pawmino believes pet care should be simple, enjoyable and thoughtfully designed. Our
            mission is to create innovative pet accessories that improve everyday life for pets and
            their parents.
          </p>
        </div>
      </section>

      <section className="px-6 md:px-12 py-16">
        <div className="max-w-6xl mx-auto rounded-[2.5rem] overflow-hidden aspect-[16/9] md:aspect-[21/9]">
          <img
            src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?crop=entropy&cs=srgb&fm=jpg&q=85&w=2000"
            alt="Pets and pet parents enjoying life with Pawmino"
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
      </section>

      <section className="px-6 md:px-12 py-16 md:py-24">
        <div className="max-w-4xl mx-auto space-y-8 text-lg text-[#1F3D2F]/80 leading-relaxed">
          <p>
            We started Pawmino with one quiet observation — the products our pets used every day
            often felt like an afterthought. Loud, plasticky, generic, hard to clean. We wanted to
            change that.
          </p>
          <p>
            Every Pawmino product is a small love letter to the bond between pets and their parents.
            We obsess over the details — the curve of a handle, the softness of a bristle, the
            quietness of a motor — so that grooming, playing and caring become rituals you both
            actually look forward to.
          </p>
          <p>
            We&apos;re proudly building Pawmino as a modern Indian D2C brand, partnering with trusted
            marketplaces like Amazon and Flipkart to bring premium pet care within reach of every
            home that loves their pet a little extra.
          </p>
        </div>
      </section>

      <section className="px-6 md:px-12 py-16 md:py-24 bg-[#F3EBD8]/40">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.3em] text-[#E07A3C] font-medium">What we stand for</span>
            <h2 className="mt-4 font-heading text-4xl md:text-5xl font-light tracking-tight text-[#1F3D2F]">
              Three quiet promises.
            </h2>
          </div>

          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {[
              { icon: Heart, title: "Pet-first design", desc: "We design with pets in mind first — comfort, safety and joy before everything else." },
              { icon: Leaf, title: "Materials we trust", desc: "Non-toxic, BPA-free, durable. Materials we'd happily use around our own families." },
              { icon: Sparkles, title: "Simple, thoughtful", desc: "Less, but better. Products that feel calm and easy to live with — every single day." },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white rounded-3xl p-8 soft-shadow">
                <div className="w-12 h-12 rounded-full bg-[#E8DFCB] flex items-center justify-center">
                  <Icon size={22} className="text-[#1F3D2F]" />
                </div>
                <h3 className="mt-6 font-heading text-xl text-[#1F3D2F]">{title}</h3>
                <p className="mt-3 text-[#1F3D2F]/70 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AvailableOn />

      <section className="px-6 md:px-12 pb-24">
        <div className="max-w-7xl mx-auto bg-[#1F3D2F] text-[#FAF5EC] rounded-[2.5rem] px-8 md:px-16 py-16 text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-light tracking-tight">
            Become a Pawmino home.
          </h2>
          <p className="mt-5 max-w-xl mx-auto text-[#FAF5EC]/75 leading-relaxed">
            Discover our growing range — designed with love, made for everyday joy.
          </p>
          <Link to="/products" data-testid="about-cta-products" className="mt-10 inline-flex items-center gap-2 bg-[#E07A3C] hover:bg-[#d06b30] text-white px-7 py-3.5 rounded-full text-base font-medium transition-colors">
            Explore Products <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
