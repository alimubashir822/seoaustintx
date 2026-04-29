import Link from "next/link";
import { caseStudies } from "@/lib/data";

const colorMap: Record<string, { bg: string; border: string; badge: string; stat: string }> = {
  blue: { bg: "bg-blue-50", border: "border-blue-200", badge: "bg-blue-100 text-blue-700", stat: "text-blue-600" },
  purple: { bg: "bg-purple-50", border: "border-purple-200", badge: "bg-purple-100 text-purple-700", stat: "text-purple-600" },
  green: { bg: "bg-green-50", border: "border-green-200", badge: "bg-green-100 text-green-700", stat: "text-green-600" },
  orange: { bg: "bg-orange-50", border: "border-orange-200", badge: "bg-orange-100 text-orange-700", stat: "text-orange-600" },
  red: { bg: "bg-red-50", border: "border-red-200", badge: "bg-red-100 text-red-700", stat: "text-red-600" },
  yellow: { bg: "bg-yellow-50", border: "border-yellow-200", badge: "bg-yellow-100 text-yellow-700", stat: "text-yellow-600" },
};

export default function CaseStudies() {
  return (
    <section id="results" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block text-orange-500 text-sm font-semibold uppercase tracking-widest mb-3">Real Results</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Proven Results Across Every Industry</h2>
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
                className={`p-6 rounded-2xl border ${c.bg} ${c.border} transition-transform hover:-translate-y-1 duration-300`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-xs font-semibold uppercase tracking-widest px-2.5 py-1 rounded-full ${c.badge}`}>
                    {cs.industry}
                  </span>
                  <span className="text-xs text-slate-500 bg-white px-2 py-1 rounded-full border">{cs.period}</span>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <div className={`text-3xl font-bold ${c.stat}`}>{cs.metric1.value}</div>
                    <div className="text-xs text-slate-600 mt-1">{cs.metric1.label}</div>
                  </div>
                  <div>
                    <div className={`text-3xl font-bold ${c.stat}`}>{cs.metric2.value}</div>
                    <div className="text-xs text-slate-600 mt-1">{cs.metric2.label}</div>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed mb-4">{cs.summary}</p>

                <Link
                  href="/case-studies"
                  className="inline-block text-sm font-semibold text-slate-700 hover:text-orange-500 transition-colors"
                >
                  Get similar results →
                </Link>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-xl transition-colors shadow-lg shadow-orange-500/20"
          >
            View All Case Studies
          </Link>
        </div>
      </div>
    </section>
  );
}
