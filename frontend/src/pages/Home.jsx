import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, ShieldCheck, PawPrint, Feather, HeartHandshake, Sun, Quote, Star, ArrowUpRight } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import ProductCard from "@/components/ProductCard";
import MarketplaceButton from "@/components/MarketplaceButton";
import AvailableOn from "@/components/AvailableOn";
import { PRODUCTS, CATEGORIES, WHY_PAWMINO, REVIEWS, GLOBAL_FAQS, BLOG_POSTS, MARKETPLACES } from "@/data/site";

const iconMap = { Sparkles, ShieldCheck, PawPrint, Feather, HeartHandshake, Sun };

const HeroProductFrame = ({ product, rotate = 0, delay = 0 }) => (
  <div
    className="relative bg-gradient-to-br from-white to-[#F1E9D6] rounded-[2rem] aspect-square overflow-hidden soft-shadow"
    style={{ transform: `rotate(${rotate}deg)`, animationDelay: `${delay}ms` }}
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
  const trust = WHY_PAWMINO;

  return (
    <div data-testid="home-page">
      {/* HERO — PRODUCT FOCUSED */}
      <section data-testid="hero-section" className="relative px-6 md:px-12 pt-10 md:pt-16 pb-20 md:pb-28 overflow-hidden">
        {/* subtle decorative blob */}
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
              <MarketplaceButton name="Flipkart" url={MARKETPLACES.flipkart} size="lg" testid="hero-cta-flipkart" label="Shop on Flipkart" />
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

          {/* PRODUCT-FIRST COMPOSITION */}
          <div className="lg:col-span-7 relative">
            <div className="grid grid-cols-12 grid-rows-6 gap-4 md:gap-5 h-[520px] md:h-[600px]">
              {/* Big focal product — Steam Brush */}
              <div className="col-span-12 sm:col-span-8 row-span-4 relative">
                <HeroProductFrame product={PRODUCTS[0]} />
              </div>
              {/* Top right */}
              <div className="col-span-6 sm:col-span-4 row-span-3 relative">
                <HeroProductFrame product={PRODUCTS[2]} delay={120} />
              </div>
              {/* Bottom right */}
              <div className="col-span-6 sm:col-span-4 row-span-3 relative">
                <HeroProductFrame product={PRODUCTS[1]} delay={240} />
              </div>
              {/* Bottom left lifestyle tile */}
              <div className="col-span-12 sm:col-span-8 row-span-2 relative rounded-[2rem] overflow-hidden soft-shadow">
                <img
                  src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400"
                  alt="Happy pets with Pawmino"
                  className="w-full h-full object-cover"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#1F3D2F]/55 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 text-[#FAF5EC]">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[#FAF5EC]/85">Loved by pets</p>
                  <p className="mt-1 font-heading text-lg leading-tight">Designed for everyday joy</p>
                </div>
              </div>
            </div>

            {/* floating trust pill */}
            <div className="hidden md:flex absolute -bottom-5 -right-5 bg-white rounded-2xl p-4 soft-shadow gap-3 items-center max-w-[230px]">
              <div className="w-10 h-10 rounded-full bg-[#E8DFCB] flex items-center justify-center">
                <HeartHandshake size={20} className="text-[#1F3D2F]" />
              </div>
              <div>
                <p className="text-sm font-medium text-[#1F3D2F]">Premium quality</p>
                <p className="text-xs text-[#1F3D2F]/60">Pet-safe & built to last</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS — moved up, right after hero */}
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

      {/* TRUST SECTION (Why Pawmino — 6 cards) */}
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
            {trust.map((item, i) => {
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

          <div className="mt-12 grid md:grid-cols-2 gap-6">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                to="/products"
                data-testid={`category-card-${cat.slug}`}
                className="group relative overflow-hidden rounded-3xl aspect-[5/4] bg-[#E8DFCB] soft-shadow-hover"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1F3D2F]/80 via-[#1F3D2F]/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8 text-[#FAF5EC]">
                  <p className="text-xs uppercase tracking-[0.25em] text-[#FAF5EC]/80">Collection</p>
                  <h3 className="mt-2 font-heading text-3xl">{cat.name}</h3>
                  <p className="mt-1 text-[#FAF5EC]/85">{cat.blurb}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium">
                    Explore <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT TEASER */}
      <section data-testid="about-teaser" className="py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative rounded-[2rem] overflow-hidden aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1623387641168-d9803ddd3f35?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400"
                alt="Pawmino brand story"
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
          <div className="lg:col-span-6 order-1 lg:order-2">
            <span className="text-xs uppercase tracking-[0.3em] text-[#E07A3C] font-medium">Our Story</span>
            <h2 className="mt-4 font-heading text-4xl md:text-5xl font-light tracking-tight text-[#1F3D2F]">
              Pet care, beautifully reimagined.
            </h2>
            <p className="mt-6 text-lg text-[#1F3D2F]/75 leading-relaxed">
              Pawmino believes pet care should be simple, enjoyable and thoughtfully designed.
            </p>
            <p className="mt-4 text-[#1F3D2F]/70 leading-relaxed">
              Our mission is to create innovative pet accessories that improve everyday life for
              pets and their parents — products you&apos;ll actually enjoy using, made from materials
              you can trust.
            </p>
            <Link
              to="/about"
              data-testid="about-teaser-cta"
              className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#1F3D2F]/20 hover:bg-[#1F3D2F] hover:text-[#FAF5EC] text-[#1F3D2F] transition-colors text-sm font-medium"
            >
              Read our story <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* AVAILABLE ON */}
      <div className="bg-[#F3EBD8]/40">
        <AvailableOn />
      </div>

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

      {/* BLOG TEASER */}
      <section data-testid="blog-teaser" className="py-24 md:py-32 px-6 md:px-12 bg-[#F3EBD8]/40">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-xl">
              <span className="text-xs uppercase tracking-[0.3em] text-[#E07A3C] font-medium">Pet Care Blog</span>
              <h2 className="mt-4 font-heading text-4xl md:text-5xl font-light tracking-tight text-[#1F3D2F]">
                Stories, tips & guides.
              </h2>
            </div>
            <Link to="/blog" data-testid="blog-view-all" className="text-[#1F3D2F] hover:text-[#E07A3C] transition-colors inline-flex items-center gap-2 font-medium">
              All articles <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                data-testid={`blog-teaser-${post.slug}`}
                className="group bg-white rounded-3xl overflow-hidden soft-shadow soft-shadow-hover"
              >
                <div className="aspect-[5/3] overflow-hidden bg-[#E8DFCB]">
                  <img
                    src={post.cover}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-7">
                  <p className="text-xs uppercase tracking-[0.22em] text-[#E07A3C] font-medium">{post.category} · {post.readTime}</p>
                  <h3 className="mt-3 font-heading text-xl text-[#1F3D2F] group-hover:text-[#E07A3C] transition-colors">{post.title}</h3>
                  <p className="mt-3 text-[#1F3D2F]/70 leading-relaxed text-[15px]">{post.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section data-testid="home-faq-section" className="py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs uppercase tracking-[0.3em] text-[#E07A3C] font-medium">FAQs</span>
            <h2 className="mt-4 font-heading text-4xl md:text-5xl font-light tracking-tight text-[#1F3D2F]">
              Questions, answered.
            </h2>
          </div>
          <Accordion type="single" collapsible className="mt-12">
            {GLOBAL_FAQS.slice(0, 5).map((f, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="border-b border-[#E8DFCB]" data-testid={`home-faq-${i}`}>
                <AccordionTrigger className="text-left font-heading text-lg md:text-xl text-[#1F3D2F] hover:no-underline py-6">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-[#1F3D2F]/75 leading-relaxed text-base pb-6">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <div className="mt-10 text-center">
            <Link
              to="/faqs"
              data-testid="home-faq-view-all"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#1F3D2F]/20 hover:bg-[#1F3D2F] hover:text-[#FAF5EC] text-[#1F3D2F] transition-colors text-sm font-medium"
            >
              All FAQs <ArrowRight size={16} />
            </Link>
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
            Pawmino products are available on Amazon and Flipkart — with verified delivery, easy
            returns, and the same premium care your pet deserves.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <MarketplaceButton name="Amazon" url={MARKETPLACES.amazon} size="lg" testid="cta-amazon" label="Shop on Amazon" />
            <MarketplaceButton name="Flipkart" url={MARKETPLACES.flipkart} size="lg" testid="cta-flipkart" label="Shop on Flipkart" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
