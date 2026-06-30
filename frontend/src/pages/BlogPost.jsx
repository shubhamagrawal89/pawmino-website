import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { BLOG_POSTS } from "@/data/site";

const BlogPost = () => {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return <Navigate to="/blog" replace />;

  const related = BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <div data-testid={`blog-post-${post.slug}`}>
      <section className="px-6 md:px-12 pt-12 pb-8">
        <div className="max-w-3xl mx-auto">
          <Link to="/blog" data-testid="blog-back" className="inline-flex items-center gap-2 text-[#1F3D2F]/70 hover:text-[#1F3D2F] text-sm">
            <ArrowLeft size={16} /> All articles
          </Link>
          <p className="mt-8 text-xs uppercase tracking-[0.25em] text-[#E07A3C] font-medium">
            {post.category} · {post.readTime}
          </p>
          <h1 className="mt-4 font-heading text-4xl md:text-5xl font-light tracking-tight text-[#1F3D2F] text-balance">
            {post.title}
          </h1>
        </div>
      </section>

      <section className="px-6 md:px-12 pb-12">
        <div className="max-w-5xl mx-auto rounded-[2rem] overflow-hidden aspect-[16/9]">
          <img src={post.cover} alt={post.title} className="w-full h-full object-cover" />
        </div>
      </section>

      <section className="px-6 md:px-12 pb-24">
        <article className="max-w-3xl mx-auto prose prose-lg prose-stone">
          {post.body.split("\n\n").map((para, i) => (
            <p key={i} className="text-lg text-[#1F3D2F]/85 leading-relaxed mb-6">
              {para}
            </p>
          ))}
        </article>
      </section>

      <section className="px-6 md:px-12 pb-24">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-heading text-3xl text-[#1F3D2F] mb-8">Related reads</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {related.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                data-testid={`related-${post.slug}`}
                className="group bg-white rounded-3xl overflow-hidden soft-shadow soft-shadow-hover"
              >
                <div className="aspect-[5/3] overflow-hidden bg-[#E8DFCB]">
                  <img src={post.cover} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                </div>
                <div className="p-6">
                  <p className="text-xs uppercase tracking-[0.22em] text-[#E07A3C] font-medium">{post.category}</p>
                  <h3 className="mt-2 font-heading text-lg text-[#1F3D2F] group-hover:text-[#E07A3C] transition-colors">{post.title}</h3>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[#1F3D2F]">Read <ArrowRight size={14} /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPost;
