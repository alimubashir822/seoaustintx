import Link from "next/link";
import { ArrowRight, TrendingUp } from "lucide-react";
import { caseStudies } from "@/lib/data";

const colorMap: Record<string, { bg: string; border: string; badge: string; stat: string; glow: string }> = {
  blue: { bg: "bg-blue-50", border: "border-blue-200", badge: "bg-blue-100 text-blue-700", stat: "text-blue-700", glow: "hover:shadow-blue-200/60" },
  purple: { bg: "bg-purple-50", border: "border-purple-200", badge: "bg-purple-100 text-purple-700", stat: "text-purple-700", glow: "hover:shadow-purple-200/60" },
  green: { bg: "bg-green-50", border: "border-green-200", badge: "bg-green-100 text-green-700", stat: "text-green-700", glow: "hover:shadow-green-200/60" },
  orange: { bg: "bg-orange-50", border: "border-orange-200", badge: "bg-orange-100 text-orange-700", stat: "text-orange-700", glow: "hover:shadow-orange-200/60" },
  red: { bg: "bg-red-50", border: "border-red-200", badge: "bg-red-100 text-red-700", stat: "text-red-700", glow: "hover:shadow-red-200/60" },
  yellow: { bg: "bg-amber-50", border: "border-amber-200", badge: "bg-amber-100 text-amber-700", stat: "text-amber-700", glow: "hover:shadow-amber-200/60" },
};

export default function CaseStudies() {
  return (
    <section id="results" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block text-blue-700 text-sm font-bold uppercase tracking-widest mb-3 bg-blue-50 px-4 py-1.5 rounded-full">Real Results</span>
          <h2 className="text-slate-900 mb-4">Proven Results Across Every Industry</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            We let the numbers speak. Here&apos;s what we&apos;ve achieved for Austin businesses just like yours.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {caseStudies.map((cs) => {
            const c = colorMap[cs.color] ?? colorMap.blue;
            return (
              <div
                key={cs.slug}
                className={`rounded-2xl border-2 ${c.bg} ${c.border} overflow-hidden hover:-translate-y-1.5 hover:shadow-xl ${c.glow} transition-all duration-300`}
              >
                <div className="px-6 py-5">
                  <div className="flex items-center justify-between mb-5">
                    <span className={`text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full ${c.badge}`}>
                      {cs.industry}
                    </span>
                    <span className="text-xs text-slate-500 bg-white px-2.5 py-1 rounded-full border font-medium">{cs.period}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <div className={`text-3xl font-bold ${c.stat}`}>{cs.metric1.value}</div>
                      <div className="text-xs text-slate-500 mt-1 font-medium">{cs.metric1.label}</div>
                    </div>
                    <div>
                      <div className={`text-3xl font-bold ${c.stat}`}>{cs.metric2.value}</div>
                      <div className="text-xs text-slate-500 mt-1 font-medium">{cs.metric2.label}</div>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">{cs.summary}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs text-slate-400">
                      <TrendingUp className="w-3.5 h-3.5 text-green-500" />
                      {cs.period}
                    </div>
                    <Link
                      href="/case-studies"
                      className="text-xs font-bold text-orange-500 hover:text-orange-600 transition-colors"
                    >
                      View details →
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/case-studies"
            className="btn-cta inline-flex items-center gap-2 text-white font-bold px-8 py-4 rounded-xl"
          >
            View All Case Studies <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
