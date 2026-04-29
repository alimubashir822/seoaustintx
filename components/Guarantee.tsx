import Link from "next/link";
import { ShieldCheck, Clock, TrendingUp } from "lucide-react";

export default function Guarantee() {
  return (
    <section className="py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-orange-500/15 border border-orange-500/30 text-orange-400 text-sm font-semibold px-4 py-2 rounded-full mb-6">
            <ShieldCheck className="w-4 h-4" />
            Our Performance Guarantee
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            We&apos;re So Confident, We Back It With a{" "}
            <span className="text-orange-500">60-Day Guarantee</span>
          </h2>

          <p className="text-lg text-slate-300 mb-12 max-w-2xl mx-auto">
            If we don&apos;t move the needle or show meaningful improvements within 60 days, your next month is on us. No fine print. No excuses.
          </p>

          <div className="grid sm:grid-cols-3 gap-6 mb-12">
            {[
              {
                icon: ShieldCheck,
                title: "Risk-Free Start",
                desc: "Start with confidence. If we don't deliver results, you don't pay for the next month.",
              },
              {
                icon: TrendingUp,
                title: "Measurable Growth",
                desc: "We track rankings, traffic, calls, and leads — you see exactly what's improving.",
              },
              {
                icon: Clock,
                title: "No Long-Term Lock-In",
                desc: "Month-to-month flexibility. Stay because we deliver results, not because you're locked in.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="bg-slate-800 rounded-2xl p-6 text-left">
                  <div className="w-10 h-10 bg-orange-500/20 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-orange-500" />
                  </div>
                  <h3 className="font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-400">{item.desc}</p>
                </div>
              );
            })}
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-colors shadow-lg shadow-orange-500/25"
          >
            Claim Your Free Strategy Call
          </Link>
        </div>
      </div>
    </section>
  );
}
