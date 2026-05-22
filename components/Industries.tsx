import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industries } from "@/lib/data";

export default function Industries() {
  return (
    <section id="industries" className="py-24 bg-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block text-blue-700 text-sm font-bold uppercase tracking-widest mb-3 bg-blue-100 px-4 py-1.5 rounded-full">Industries We Serve</span>
          <h2 className="text-slate-900 mb-4">Specialized SEO for Your Industry</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            We understand the unique challenges of local businesses across Austin&apos;s key industries — and we have the case studies to prove it.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {industries.map((industry) => (
            <Link
              key={industry.slug}
              href={`/industries/${industry.slug}`}
              className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-blue-100 hover:border-blue-400 hover:shadow-lg hover:shadow-blue-900/8 transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 group-hover:bg-blue-700 transition-all duration-300">
                <span className="group-hover:grayscale group-hover:brightness-0 group-hover:invert transition-all">{industry.emoji}</span>
              </div>
              <div>
                <h3 className="text-slate-900 mb-1 group-hover:text-blue-700 transition-colors">{industry.name}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{industry.desc}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/industries"
            className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white font-bold px-8 py-4 rounded-xl transition-colors shadow-lg shadow-blue-900/20"
          >
            View All Industries <ArrowRight className="w-4 h-4" />
          </Link>
          <p className="text-slate-600 text-sm">
            Don&apos;t see yours?{" "}
            <Link href="/contact" className="text-orange-500 font-bold hover:underline">Contact us</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
