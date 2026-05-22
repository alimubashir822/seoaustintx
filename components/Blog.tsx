import Link from "next/link";
import { Clock, ArrowRight } from "lucide-react";
import { blogPosts } from "@/lib/data";

const categoryConfig: Record<string, { badge: string; gradient: string }> = {
  "Solar SEO":        { badge: "bg-amber-100 text-amber-700",   gradient: "from-amber-500 to-orange-600" },
  "Strategy":         { badge: "bg-blue-100 text-blue-700",     gradient: "from-blue-600 to-blue-800" },
  "Dental SEO":       { badge: "bg-green-100 text-green-700",   gradient: "from-green-500 to-emerald-700" },
  "Pricing":          { badge: "bg-purple-100 text-purple-700", gradient: "from-purple-600 to-indigo-700" },
  "Architecture SEO": { badge: "bg-indigo-100 text-indigo-700", gradient: "from-indigo-600 to-blue-800" },
  "Law Firm SEO":     { badge: "bg-red-100 text-red-700",       gradient: "from-red-600 to-rose-700" },
};

export default function Blog() {
  return (
    <section id="blog" className="py-24 bg-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block text-blue-700 text-sm font-bold uppercase tracking-widest mb-3 bg-blue-100 px-4 py-1.5 rounded-full">Expert Insights</span>
          <h2 className="text-slate-900 mb-4">Local SEO Resources &amp; Guides</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Stay ahead of the competition with our latest strategies, guides, and Austin SEO insights.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.slice(0, 6).map((post) => {
            const config = categoryConfig[post.category] ?? { badge: "bg-gray-100 text-gray-700", gradient: "from-slate-600 to-slate-800" };
            return (
              <article
                key={post.slug}
                className="group bg-white rounded-2xl border border-blue-100 overflow-hidden hover:shadow-xl hover:shadow-blue-900/8 hover:-translate-y-1 transition-all duration-300"
              >
                {/* Thumbnail */}
                <div className={`h-44 bg-gradient-to-br ${config.gradient} flex items-end p-5 relative overflow-hidden`}>
                  <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_20%,white,transparent_60%)]" />
                  <span className={`relative px-3 py-1 rounded-full text-xs font-bold ${config.badge}`}>
                    {post.category}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="text-slate-900 leading-snug mb-2 group-hover:text-blue-700 transition-colors text-base">
                    {post.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <span className="flex items-center gap-1.5 text-xs text-slate-400">
                      <Clock className="w-3.5 h-3.5" />{post.readTime}
                    </span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-orange-500 hover:text-orange-600 transition-colors"
                    >
                      Read More <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 border-2 border-blue-700 hover:bg-blue-700 hover:text-white text-blue-700 font-bold px-8 py-3.5 rounded-xl transition-all duration-200"
          >
            View All Articles <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
