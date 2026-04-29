import Link from "next/link";
import { Clock } from "lucide-react";
import { blogPosts } from "@/lib/data";

const categoryColors: Record<string, string> = {
  "Solar SEO": "bg-yellow-50 text-yellow-700",
  "Strategy": "bg-blue-50 text-blue-700",
  "Dental SEO": "bg-green-50 text-green-700",
  "Pricing": "bg-purple-50 text-purple-700",
  "Architecture SEO": "bg-indigo-50 text-indigo-700",
  "Law Firm SEO": "bg-red-50 text-red-700",
};

export default function Blog() {
  return (
    <section id="blog" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block text-orange-500 text-sm font-semibold uppercase tracking-widest mb-3">Expert Insights</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Local SEO Resources & Guides</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Stay ahead of the competition with our latest strategies, guides, and Austin SEO insights.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.slice(0, 6).map((post) => (
            <article
              key={post.slug}
              className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg hover:border-orange-100 transition-all duration-300"
            >
              <div className="h-40 bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${categoryColors[post.category] ?? "bg-gray-100 text-gray-700"}`}>
                  {post.category}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-slate-900 text-base leading-snug mb-2 group-hover:text-orange-500 transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1 text-xs text-slate-400">
                    <Clock className="w-3 h-3" />{post.readTime}
                  </span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-xs font-semibold text-orange-500 hover:text-orange-600 transition-colors"
                  >
                    Read More →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 border border-slate-300 hover:border-orange-400 hover:text-orange-500 text-slate-700 font-semibold px-8 py-3.5 rounded-xl transition-colors"
          >
            View All Articles
          </Link>
        </div>
      </div>
    </section>
  );
}
