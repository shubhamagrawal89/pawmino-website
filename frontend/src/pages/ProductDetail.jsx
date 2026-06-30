import { useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, Check, PawPrint, ZoomIn, ArrowRight } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import MarketplaceButton from "@/components/MarketplaceButton";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS, MARKETPLACES } from "@/data/site";

const PlaceholderImage = ({ label }) => (
  <div className="absolute inset-0 flex flex-col items-center justify-center text-[#1F3D2F]/30">
    <PawPrint size={72} strokeWidth={1.1} />
    <span className="mt-4 text-[10px] uppercase tracking-[0.3em]">{label}</span>
  </div>
);

const GalleryFrame = ({ product, label, isThumb = false }) => (
  <div className="relative aspect-square w-full rounded-3xl bg-gradient-to-br from-white to-[#E8DFCB] overflow-hidden">
    {product.image ? (
      <img
        src={product.image}
        alt={product.name}
        className={`w-full h-full object-contain ${isThumb ? "p-3" : "p-8"} drop-shadow-[0_18px_24px_rgba(31,61,47,0.18)]`}
      />
    ) : (
      <PlaceholderImage label={label} />
    )}
  </div>
);

const ProductDetail = () => {
  const { slug } = useParams();
  const product = PRODUCTS.find((p) => p.slug === slug);
  const [zoom, setZoom] = useState(false);

  if (!product) return <Navigate to="/products" replace />;

  const related = PRODUCTS.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <div data-testid={`product-detail-${product.slug}`}>
      <section className="px-6 md:px-12 pt-10 pb-12">
        <div className="max-w-7xl mx-auto">
          <Link
            to="/products"
            data-testid="product-detail-back"
            className="inline-flex items-center gap-2 text-[#1F3D2F]/70 hover:text-[#1F3D2F] text-sm mb-8"
          >
            <ArrowLeft size={16} /> All products
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Gallery */}
            <div>
              <div
                className={`relative cursor-zoom-in transition-transform duration-500 ${zoom ? "scale-[1.03]" : ""}`}
                onClick={() => setZoom((v) => !v)}
                data-testid="product-detail-gallery-main"
              >
                <GalleryFrame product={product} label={`${product.name} — main`} />
                <span className="absolute top-4 right-4 bg-white/90 backdrop-blur rounded-full p-2 text-[#1F3D2F]">
                  <ZoomIn size={16} />
                </span>
              </div>
              <div className="mt-4 grid grid-cols-4 gap-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} data-testid={`product-detail-thumb-${i}`} className="rounded-2xl overflow-hidden cursor-pointer">
                    <GalleryFrame product={product} label={`view ${i}`} isThumb />
                  </div>
                ))}
              </div>
            </div>

            {/* Info */}
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-[#E07A3C] font-medium">
                {product.category}
              </span>
              <h1 className="mt-3 font-heading text-4xl md:text-5xl font-light tracking-tight text-[#1F3D2F]">
                {product.name}
              </h1>
              <p className="mt-5 text-lg text-[#1F3D2F]/75 leading-relaxed">{product.longDesc}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                <MarketplaceButton name="Amazon" url={product.amazonUrl || MARKETPLACES.amazon} size="lg" testid="product-detail-amazon" label="Buy on Amazon" />
                <MarketplaceButton name="Flipkart" url={product.flipkartUrl || MARKETPLACES.flipkart} size="lg" testid="product-detail-flipkart" label="Buy on Flipkart" />
              </div>

              <div className="mt-10 grid sm:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-heading text-lg text-[#1F3D2F] mb-3">Key Features</h3>
                  <ul className="space-y-2">
                    {product.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-[#1F3D2F]/80 text-[15px]">
                        <Check size={16} className="text-[#E07A3C] mt-1 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-heading text-lg text-[#1F3D2F] mb-3">Benefits</h3>
                  <ul className="space-y-2">
                    {product.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-[#1F3D2F]/80 text-[15px]">
                        <Check size={16} className="text-[#E07A3C] mt-1 flex-shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-10 p-6 rounded-3xl bg-[#E8DFCB]/40 border border-[#E8DFCB]">
                <p className="text-xs uppercase tracking-[0.22em] text-[#1F3D2F]/60 font-medium">Suitable For</p>
                <p className="mt-2 text-[#1F3D2F]">{product.suitableFor}</p>
              </div>
            </div>
          </div>

          {/* How to use */}
          <div className="mt-24 grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-[#E07A3C] font-medium">How to Use</span>
              <h2 className="mt-3 font-heading text-3xl md:text-4xl font-light tracking-tight text-[#1F3D2F]">
                Effortless from day one.
              </h2>
            </div>
            <ol className="space-y-4">
              {product.howToUse.map((step, i) => (
                <li key={i} data-testid={`how-to-use-step-${i}`} className="flex gap-4 bg-white p-5 rounded-2xl soft-shadow">
                  <span className="w-8 h-8 rounded-full bg-[#1F3D2F] text-[#FAF5EC] flex items-center justify-center text-sm font-medium flex-shrink-0">
                    {i + 1}
                  </span>
                  <p className="text-[#1F3D2F]/85 leading-relaxed pt-1">{step}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* Specifications */}
          {product.specs && (
            <div className="mt-24" data-testid="product-specs">
              <div className="max-w-2xl">
                <span className="text-xs uppercase tracking-[0.3em] text-[#E07A3C] font-medium">Specifications</span>
                <h2 className="mt-3 font-heading text-3xl md:text-4xl font-light tracking-tight text-[#1F3D2F]">
                  Built right, down to the detail.
                </h2>
              </div>
              <dl className="mt-10 grid sm:grid-cols-2 gap-x-12 gap-y-0 bg-white rounded-3xl soft-shadow overflow-hidden">
                {product.specs.map((s, i) => (
                  <div
                    key={s.label}
                    data-testid={`spec-${i}`}
                    className="flex items-start justify-between gap-6 px-8 py-5 border-b border-[#E8DFCB] last:border-b-0 sm:[&:nth-last-child(2)]:border-b-0"
                  >
                    <dt className="text-sm uppercase tracking-[0.18em] text-[#1F3D2F]/55 font-medium">{s.label}</dt>
                    <dd className="text-sm text-[#1F3D2F] font-medium text-right">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {/* FAQs */}
          <div className="mt-24 max-w-3xl mx-auto">
            <div className="text-center">
              <span className="text-xs uppercase tracking-[0.3em] text-[#E07A3C] font-medium">FAQs</span>
              <h2 className="mt-3 font-heading text-3xl md:text-4xl font-light tracking-tight text-[#1F3D2F]">
                Good to know.
              </h2>
            </div>
            <Accordion type="single" collapsible className="mt-10">
              {product.faqs.map((f, i) => (
                <AccordionItem key={i} value={`pf-${i}`} className="border-b border-[#E8DFCB]" data-testid={`product-faq-${i}`}>
                  <AccordionTrigger className="text-left font-heading text-lg text-[#1F3D2F] hover:no-underline py-5">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-[#1F3D2F]/75 leading-relaxed text-base pb-5">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Marketplace CTA before related */}
          <div className="mt-24 bg-[#1F3D2F] text-[#FAF5EC] rounded-[2rem] px-8 md:px-14 py-14 text-center">
            <h2 className="font-heading text-3xl md:text-4xl font-light tracking-tight">
              Bring {product.name.replace("Pawmino ", "")} home.
            </h2>
            <p className="mt-4 text-[#FAF5EC]/75 max-w-xl mx-auto leading-relaxed">
              Trusted delivery, verified quality and easy returns — through India&apos;s favourite marketplaces.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <MarketplaceButton name="Amazon" url={product.amazonUrl || MARKETPLACES.amazon} size="lg" testid="product-cta-amazon" label="Buy on Amazon" />
              <MarketplaceButton name="Flipkart" url={product.flipkartUrl || MARKETPLACES.flipkart} size="lg" testid="product-cta-flipkart" label="Buy on Flipkart" />
            </div>
          </div>

          {/* Related products */}
          {related.length > 0 && (
            <div className="mt-24" data-testid="related-products">
              <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
                <div>
                  <span className="text-xs uppercase tracking-[0.3em] text-[#E07A3C] font-medium">You might also like</span>
                  <h2 className="mt-3 font-heading text-3xl md:text-4xl font-light tracking-tight text-[#1F3D2F]">
                    More from Pawmino.
                  </h2>
                </div>
                <Link to="/products" data-testid="related-view-all" className="text-[#1F3D2F] hover:text-[#E07A3C] inline-flex items-center gap-2 font-medium">
                  All products <ArrowRight size={16} />
                </Link>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {related.map((p, i) => (
                  <ProductCard key={p.slug} product={p} index={i} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;
