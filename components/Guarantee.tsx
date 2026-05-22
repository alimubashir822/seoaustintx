import Link from "next/link";
import { ShieldCheck, Clock, TrendingUp, ArrowRight } from "lucide-react";

export default function Guarantee() {
  return (
    <section className="py-24 bg-trust text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-500/8 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-green-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-green-500/20 border border-green-400/40 text-green-300 text-sm font-semibold px-5 py-2 rounded-full mb-6">
            <ShieldCheck className="w-4 h-4" />
            Our Performance Guarantee
          </div>

          <h2 className="mb-6 text-white">
            We&apos;re So Confident, We Back It With a{" "}
            <span className="gradient-text">60-Day Guarantee</span>
          </h2>

          <p className="text-lg text-blue-100 mb-12 max-w-2xl mx-auto">
            If we don&apos;t move the needle or show meaningful improvements within 60 days, your next month is on us. No fine print. No excuses.
          </p>

          <div className="grid sm:grid-cols-3 gap-6 mb-12">
            {[
              {
                icon: ShieldCheck,
                title: "Risk-Free Start",
                desc: "Start with confidence. If we don't deliver results, you don't pay for the next month.",
                color: "text-green-400",
                bg: "bg-green-500/15 border-green-500/20",
              },
              {
                icon: TrendingUp,
                title: "Measurable Growth",
                desc: "We track rankings, traffic, calls, and leads — you see exactly what's improving.",
                color: "text-blue-300",
                bg: "bg-blue-400/15 border-blue-400/20",
              },
              {
                icon: Clock,
                title: "No Long-Term Lock-In",
                desc: "Month-to-month flexibility. Stay because we deliver results, not because you're locked in.",
                color: "text-orange-400",
                bg: "bg-orange-500/15 border-orange-500/20",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className={`rounded-2xl p-6 text-left border bg-white/5 ${item.bg}`}>
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 bg-white/10`}>
                    <Icon className={`w-5 h-5 ${item.color}`} />
                  </div>
                  <h3 className="text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-blue-200">{item.desc}</p>
                </div>
              );
            })}
          </div>

          <Link
            href="/contact"
            className="btn-cta inline-flex items-center gap-2 text-white font-bold px-9 py-4 rounded-xl text-lg"
          >
            Claim Your Free Strategy Call <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
