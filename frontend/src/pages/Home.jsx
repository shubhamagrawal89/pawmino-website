import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, ShieldCheck, PawPrint, Feather, HeartHandshake, Sun, Quote, Star } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import MarketplaceButton from "@/components/MarketplaceButton";
import { PRODUCTS, CATEGORIES, WHY_PAWMINO, REVIEWS, MARKETPLACES } from "@/data/site";

const iconMap = { Sparkles, ShieldCheck, PawPrint, Feather, HeartHandshake, Sun };

const HeroProductFrame = ({ product, delay = 0 }) => (
  <div
    className="relative bg-gradient-to-br from-white to-[#F1E9D6] rounded-[2rem] aspect-square overflow-hidden soft-shadow"
    style={{ animationDelay: `${delay}ms` }}
  >
    {product.image ? (
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-full object-contain p-6 drop-shadow-[0_20px_25px_rgba(31,61,47,0.18)]"
      />
    ) : (
      <div className="absolute inset-0 flex flex-col items-center justify-center text-[#1F3D2F]/30">
        <PawPrint size={56} strokeWidth={1.1} />
        <span className="mt-3 text-[10px] uppercase tracking-[0.28em] text-center px-4">
          {product.name.replace("Pawmino ", "")}
        </span>
      </div>
    )}
  </div>
);

const Home = () => {
  return (
    <div data-testid="home-page">
      {/* HERO — product-focused, no lifestyle stock photos */}
      <section data-testid="hero-section" className="relative px-6 md:px-12 pt-10 md:pt-16 pb-20 md:pb-28 overflow-hidden">
        <div className="absolute -top-32 -right-32 w-[420px] h-[420px] rounded-full bg-[#E07A3C]/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-[420px] h-[420px] rounded-full bg-[#1F3D2F]/8 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 fade-in-up">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#E8DFCB] text-[#1F3D2F] text-xs uppercase tracking-[0.22em] font-medium">
              <PawPrint size={14} /> Pet Care, Elevated
            </span>
            <h1 className="mt-6 font-heading text-5xl sm:text-6xl lg:text-[5rem] font-light text-[#1F3D2F] tracking-tight leading-[1.02] text-balance">
              Premium Pet Care,<br />
              <span className="italic font-extralight text-[#1F3D2F]/85">Designed with Love.</span>
            </h1>
            <p className="mt-6 text-lg text-[#1F3D2F]/75 max-w-xl leading-relaxed">
              Innovative grooming and play accessories for happier pets and happier pet parents.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                to="/products"
                data-testid="hero-cta-explore"
                className="inline-flex items-center gap-2 bg-[#1F3D2F] text-[#FAF5EC] hover:bg-[#1F3D2F]/90 px-7 py-3.5 rounded-full text-base font-medium transition-all hover:-translate-y-0.5 shadow-[0_8px_24px_rgb(0,0,0,0.08)]"
              >
                Explore Products <ArrowRight size={18} />
              </Link>
              <MarketplaceButton name="Amazon" url={MARKETPLACES.amazon} size="lg" testid="hero-cta-amazon" label="Shop on Amazon" />
            </div>

            <div className="mt-12 flex items-center gap-6 text-sm text-[#1F3D2F]/60">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill="#E07A3C" stroke="#E07A3C" />
                ))}
              </div>
              <span>Loved by 10,000+ pet parents</span>
            </div>
          </div>

          {/* 4-cell PRODUCT showcase — no lifestyle stock images */}
          <div className="lg:col-span-7 relative">
            <div className="grid grid-cols-2 gap-4 md:gap-5">
              <HeroProductFrame product={PRODUCTS[0]} />
              <HeroProductFrame product={PRODUCTS[2]} delay={120} />
              <HeroProductFrame product={PRODUCTS[1]} delay={240} />
              <HeroProductFrame product={PRODUCTS[7]} delay={360} />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section data-testid="featured-products-section" className="py-20 md:py-28 px-6 md:px-12 bg-[#F3EBD8]/40">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="text-xs uppercase tracking-[0.3em] text-[#E07A3C] font-medium">Featured Products</span>
              <h2 className="mt-4 font-heading text-4xl md:text-5xl font-light tracking-tight text-[#1F3D2F]">
                Carefully crafted. Honestly made.
              </h2>
              <p className="mt-5 text-[#1F3D2F]/70 leading-relaxed max-w-xl">
                Each Pawmino product is the result of months of thoughtful design and real-world testing
                with pets and their parents.
              </p>
            </div>
            <Link to="/products" data-testid="featured-view-all" className="text-[#1F3D2F] hover:text-[#E07A3C] transition-colors inline-flex items-center gap-2 font-medium">
              View all products <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRODUCTS.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section data-testid="trust-section" className="py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.3em] text-[#E07A3C] font-medium">Why Pawmino</span>
            <h2 className="mt-4 font-heading text-4xl md:text-5xl font-light tracking-tight text-[#1F3D2F]">
              Designed for pets. Loved by their parents.
            </h2>
            <p className="mt-5 text-[#1F3D2F]/70 leading-relaxed">
              Every Pawmino product is built around a single belief — pet care should be simple,
              enjoyable, and beautifully made.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_PAWMINO.map((item, i) => {
              const Icon = iconMap[item.icon] || PawPrint;
              return (
                <div
                  key={item.title}
                  data-testid={`trust-card-${i}`}
                  className="bg-white rounded-3xl p-8 soft-shadow soft-shadow-hover"
                >
                  <div className="w-12 h-12 rounded-full bg-[#E8DFCB] flex items-center justify-center">
                    <Icon size={22} className="text-[#1F3D2F]" />
                  </div>
                  <h3 className="mt-6 font-heading text-xl text-[#1F3D2F]">{item.title}</h3>
                  <p className="mt-3 text-[#1F3D2F]/70 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SHOP BY CATEGORY */}
      <section data-testid="categories-section" className="py-24 md:py-32 px-6 md:px-12 bg-[#F3EBD8]/40">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-xl">
              <span className="text-xs uppercase tracking-[0.3em] text-[#E07A3C] font-medium">Shop by Category</span>
              <h2 className="mt-4 font-heading text-4xl md:text-5xl font-light tracking-tight text-[#1F3D2F]">
                Find what your pet will love.
              </h2>
            </div>
            <Link to="/products" data-testid="categories-view-all" className="text-[#1F3D2F] hover:text-[#E07A3C] transition-colors inline-flex items-center gap-2 font-medium">
              View all products <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                to="/products"
                data-testid={`category-card-${cat.slug}`}
                className="group relative overflow-hidden rounded-3xl aspect-[5/4] bg-gradient-to-br from-[#F1E9D6] to-[#E8DFCB] soft-shadow-hover"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1F3D2F]/90 via-[#1F3D2F]/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-7 text-[#FAF5EC]">
                  <p className="text-xs uppercase tracking-[0.25em] text-[#FAF5EC]/80">Collection</p>
                  <h3 className="mt-2 font-heading text-2xl">{cat.name}</h3>
                  <p className="mt-1 text-[#FAF5EC]/85 text-sm">{cat.blurb}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium">
                    Explore <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section data-testid="reviews-section" className="py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.3em] text-[#E07A3C] font-medium">Pet Parents Love Pawmino</span>
            <h2 className="mt-4 font-heading text-4xl md:text-5xl font-light tracking-tight text-[#1F3D2F]">
              Words from happy homes.
            </h2>
          </div>

          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {REVIEWS.map((r, i) => (
              <article
                key={r.name}
                data-testid={`review-card-${i}`}
                className="bg-white rounded-3xl p-7 soft-shadow soft-shadow-hover flex flex-col"
              >
                <Quote size={22} className="text-[#E07A3C]" />
                <p className="mt-5 text-[#1F3D2F]/85 leading-relaxed flex-1">&ldquo;{r.quote}&rdquo;</p>
                <div className="mt-6 pt-5 border-t border-[#E8DFCB]">
                  <p className="font-medium text-[#1F3D2F]">{r.name}</p>
                  <p className="text-sm text-[#1F3D2F]/60">{r.petType} · {r.location}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section data-testid="cta-banner" className="px-6 md:px-12 pb-24">
        <div className="max-w-7xl mx-auto bg-[#1F3D2F] text-[#FAF5EC] rounded-[2.5rem] px-8 md:px-16 py-16 md:py-20 text-center relative overflow-hidden">
          <h2 className="font-heading text-4xl md:text-5xl font-light tracking-tight">
            Ready to spoil your pet?
          </h2>
          <p className="mt-5 text-[#FAF5EC]/75 max-w-xl mx-auto leading-relaxed">
            Pawmino products are exclusively available on Amazon India — with verified delivery,
            trusted quality and the premium care your pet deserves.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <MarketplaceButton name="Amazon" url={MARKETPLACES.amazon} size="lg" testid="cta-amazon" label="Shop on Amazon" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
