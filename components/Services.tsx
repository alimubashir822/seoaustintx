import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { services } from "@/lib/data";

const colorIconMap: Record<string, { bg: string; icon: string }> = {
  blue: { bg: "bg-blue-50 group-hover:bg-blue-500", icon: "text-blue-500 group-hover:text-white" },
  purple: { bg: "bg-purple-50 group-hover:bg-purple-500", icon: "text-purple-500 group-hover:text-white" },
  yellow: { bg: "bg-yellow-50 group-hover:bg-yellow-500", icon: "text-yellow-500 group-hover:text-white" },
  green: { bg: "bg-green-50 group-hover:bg-green-500", icon: "text-green-500 group-hover:text-white" },
  orange: { bg: "bg-orange-50 group-hover:bg-orange-500", icon: "text-orange-500 group-hover:text-white" },
  red: { bg: "bg-red-50 group-hover:bg-red-500", icon: "text-red-500 group-hover:text-white" },
  indigo: { bg: "bg-indigo-50 group-hover:bg-indigo-500", icon: "text-indigo-500 group-hover:text-white" },
};

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block text-orange-500 text-sm font-semibold uppercase tracking-widest mb-3">What We Do</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Full-Service Local SEO Solutions</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Everything Austin businesses need to dominate local search and convert visitors into loyal customers.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            const colors = colorIconMap[service.color] ?? colorIconMap.blue;
            return (
              <div
                key={service.slug}
                className="group p-6 rounded-2xl border border-gray-100 hover:border-orange-200 hover:shadow-lg hover:shadow-orange-500/5 transition-all duration-300 bg-white"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors ${colors.bg}`}>
                  <Icon className={`w-6 h-6 transition-colors ${colors.icon}`} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{service.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-3">{service.shortDesc}</p>
                <ul className="space-y-1.5 mb-4">
                  {service.benefits.slice(0, 2).map((b) => (
                    <li key={b} className="flex items-start gap-2 text-xs text-slate-500">
                      <CheckCircle className="w-3.5 h-3.5 text-orange-500 flex-shrink-0 mt-0.5" />
                      {b}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-orange-500 hover:text-orange-600 transition-colors"
                >
                  Learn More →
                </Link>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold px-8 py-4 rounded-xl transition-colors"
          >
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
}
