import { useState } from "react";
import ProductCard from "@/components/ProductCard";
import AvailableOn from "@/components/AvailableOn";
import { PRODUCTS, CATEGORIES } from "@/data/site";

const Products = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const categoryNames = ["All", ...CATEGORIES.map((c) => c.name)];
  const filtered =
    activeCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <div data-testid="products-page">
      <section className="px-6 md:px-12 pt-16 md:pt-24 pb-12">
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-[#E07A3C] font-medium">
            Our Products
          </span>
          <h1 className="mt-4 font-heading text-5xl md:text-6xl font-light tracking-tight text-[#1F3D2F]">
            Premium pet accessories,
            <br />
            <span className="italic font-extralight">made simple.</span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-[#1F3D2F]/70 leading-relaxed">
            Browse our growing range of grooming and play essentials — thoughtfully designed for
            cats, dogs and the people who love them.
          </p>
        </div>
      </section>

      <section className="px-6 md:px-12 pb-24">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-2 justify-center mb-12">
            {categoryNames.map((c) => (
              <button
                key={c}
                onClick={() => setActiveCategory(c)}
                data-testid={`filter-${c.toLowerCase().replace(/\s+/g, "-")}`}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                  activeCategory === c
                    ? "bg-[#1F3D2F] text-[#FAF5EC]"
                    : "bg-white text-[#1F3D2F] hover:bg-[#E8DFCB]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      <div className="bg-[#F3EBD8]/40">
        <AvailableOn />
      </div>
    </div>
  );
};

export default Products;
