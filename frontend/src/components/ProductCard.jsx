import { Link } from "react-router-dom";
import { PawPrint, ArrowUpRight } from "lucide-react";
import MarketplaceButton from "@/components/MarketplaceButton";
import { MARKETPLACES } from "@/data/site";

const ProductPlaceholder = ({ name }) => (
  <div className="absolute inset-0 flex flex-col items-center justify-center text-[#1F3D2F]/35">
    <PawPrint size={64} strokeWidth={1.1} />
    <span className="mt-4 text-[10px] uppercase tracking-[0.3em]">Product Image</span>
    <span className="mt-1 text-[11px] text-[#1F3D2F]/30">{name}</span>
  </div>
);

const ProductCard = ({ product, index = 0 }) => {
  return (
    <article
      data-testid={`product-card-${product.slug}`}
      className="group relative bg-white rounded-3xl overflow-hidden soft-shadow soft-shadow-hover flex flex-col"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <Link
        to={`/products/${product.slug}`}
        data-testid={`product-card-link-${product.slug}`}
        className="block relative aspect-square bg-gradient-to-br from-[#F1E9D6] via-[#F7F0DD] to-[#E8DFCB] overflow-hidden"
      >
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain p-6 transition-transform duration-700 group-hover:scale-105 drop-shadow-[0_20px_30px_rgba(31,61,47,0.18)]"
            loading="lazy"
          />
        ) : (
          <ProductPlaceholder name={product.name} />
        )}

        <span className="absolute top-4 left-4 inline-flex items-center px-3 py-1 rounded-full bg-white/85 backdrop-blur text-[10px] uppercase tracking-[0.22em] text-[#E07A3C] font-semibold">
          {product.category}
        </span>
        <span className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/85 backdrop-blur flex items-center justify-center text-[#1F3D2F] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          <ArrowUpRight size={16} />
        </span>
      </Link>

      <div className="p-6 md:p-7 flex flex-col flex-1">
        <h3 className="font-heading text-2xl text-[#1F3D2F] tracking-tight">
          <Link to={`/products/${product.slug}`} className="hover:text-[#E07A3C] transition-colors">
            {product.name}
          </Link>
        </h3>
        <p className="mt-3 text-[#1F3D2F]/70 text-[15px] leading-relaxed">
          {product.shortDesc}
        </p>

        <ul className="mt-5 space-y-1.5">
          {product.features.slice(0, 3).map((f) => (
            <li key={f} className="text-sm text-[#1F3D2F]/70 flex items-start gap-2">
              <span className="mt-[7px] w-1 h-1 rounded-full bg-[#E07A3C] flex-shrink-0" />
              {f}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6 flex flex-wrap gap-2">
          <MarketplaceButton
            name="Amazon"
            url={product.amazonUrl || MARKETPLACES.amazon}
            size="sm"
            testid={`product-${product.slug}-amazon-btn`}
          />
          <MarketplaceButton
            name="Flipkart"
            url={product.flipkartUrl || MARKETPLACES.flipkart}
            size="sm"
            testid={`product-${product.slug}-flipkart-btn`}
          />
          <Link
            to={`/products/${product.slug}`}
            data-testid={`product-${product.slug}-details-btn`}
            className="ml-auto inline-flex items-center px-4 py-2 rounded-full text-sm font-medium text-[#1F3D2F] hover:text-[#E07A3C] transition-colors"
          >
            Details →
          </Link>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
