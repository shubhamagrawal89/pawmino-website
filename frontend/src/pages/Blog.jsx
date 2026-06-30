import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { BLOG_POSTS } from "@/data/site";

const Blog = () => {
  const [featured, ...rest] = BLOG_POSTS;
  return (
    <div data-testid="blog-page">
      <section className="px-6 md:px-12 pt-16 md:pt-24 pb-12">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-[#E07A3C] font-medium">Pet Care Blog</span>
          <h1 className="mt-4 font-heading text-5xl md:text-6xl font-light tracking-tight text-[#1F3D2F]">
            Stories, guides &
            <br />
            <span className="italic font-extralight">honest pet wisdom.</span>
          </h1>
        </div>
      </section>

      <section className="px-6 md:px-12 pb-24">
        <div className="max-w-7xl mx-auto">
          {/* Featured */}
          <Link
            to={`/blog/${featured.slug}`}
            data-testid="blog-featured"
            className="group block bg-white rounded-[2rem] overflow-hidden soft-shadow soft-shadow-hover grid md:grid-cols-2 gap-0 mb-12"
          >
            <div className="aspect-[5/4] md:aspect-auto overflow-hidden bg-[#E8DFCB]">
              <img
                src={featured.cover}
                alt={featured.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <span className="text-xs uppercase tracking-[0.25em] text-[#E07A3C] font-medium">
                {featured.category} · {featured.readTime}
              </span>
              <h2 className="mt-3 font-heading text-3xl md:text-4xl font-light tracking-tight text-[#1F3D2F] group-hover:text-[#E07A3C] transition-colors">
                {featured.title}
              </h2>
              <p className="mt-4 text-[#1F3D2F]/70 leading-relaxed">{featured.excerpt}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-[#1F3D2F] font-medium">
                Read article <ArrowRight size={16} />
              </span>
            </div>
          </Link>

          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                data-testid={`blog-card-${post.slug}`}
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
    </div>
  );
};

export default Blog;
