import Link from "next/link";
import { industries } from "@/lib/data";

export default function Industries() {
  return (
    <section id="industries" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block text-orange-500 text-sm font-semibold uppercase tracking-widest mb-3">Industries We Serve</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Specialized SEO for Your Industry</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            We understand the unique challenges of local businesses across Austin&apos;s key industries — and we have the case studies to prove it.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {industries.map((industry) => (
            <div
              key={industry.slug}
              className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-gray-100 hover:border-orange-200 hover:shadow-md transition-all duration-300 group cursor-pointer"
            >
              <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 group-hover:bg-orange-500 transition-colors">
                <span>{industry.emoji}</span>
              </div>
              <div>
                <h3 className="font-bold text-slate-900 mb-1">{industry.name}</h3>
                <p className="text-sm text-slate-600">{industry.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/industries"
            className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold px-8 py-4 rounded-xl transition-colors"
          >
            View All Industries
          </Link>
          <p className="flex items-center justify-center text-slate-600 text-sm">
            Don&apos;t see yours?{" "}
            <Link href="/contact" className="text-orange-500 font-semibold hover:underline ml-1">Contact us</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
