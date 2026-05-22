import Link from "next/link";
import { CheckCircle, ArrowRight } from "lucide-react";
import { services } from "@/lib/data";

const colorIconMap: Record<string, { bg: string; icon: string; hover: string }> = {
  blue: { bg: "bg-blue-50", icon: "text-blue-600", hover: "group-hover:bg-blue-600" },
  purple: { bg: "bg-purple-50", icon: "text-purple-600", hover: "group-hover:bg-purple-600" },
  yellow: { bg: "bg-amber-50", icon: "text-amber-600", hover: "group-hover:bg-amber-500" },
  green: { bg: "bg-green-50", icon: "text-green-600", hover: "group-hover:bg-green-600" },
  orange: { bg: "bg-orange-50", icon: "text-orange-600", hover: "group-hover:bg-orange-500" },
  red: { bg: "bg-red-50", icon: "text-red-600", hover: "group-hover:bg-red-600" },
  indigo: { bg: "bg-indigo-50", icon: "text-indigo-600", hover: "group-hover:bg-indigo-600" },
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block text-blue-700 text-sm font-bold uppercase tracking-widest mb-3 bg-blue-50 px-4 py-1.5 rounded-full">What We Do</span>
          <h2 className="text-slate-900 mb-4">Full-Service Local SEO Solutions</h2>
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
                className="group p-7 rounded-2xl border border-gray-100 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300 bg-white"
              >
                <div className={`w-13 h-13 w-12 h-12 rounded-2xl flex items-center justify-center mb-5 transition-all duration-300 ${colors.bg} ${colors.hover}`}>
                  <Icon className={`w-6 h-6 transition-colors duration-300 ${colors.icon} group-hover:text-white`} />
                </div>
                <h3 className="text-slate-900 mb-2 group-hover:text-blue-700 transition-colors">{service.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">{service.shortDesc}</p>
                <ul className="space-y-2 mb-5">
                  {service.benefits.slice(0, 2).map((b) => (
                    <li key={b} className="flex items-start gap-2 text-xs text-slate-500">
                      <CheckCircle className="w-3.5 h-3.5 text-green-500 flex-shrink-0 mt-0.5" />
                      {b}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-bold text-orange-500 hover:text-orange-600 transition-colors"
                >
                  Learn More <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white font-bold px-8 py-4 rounded-xl transition-colors shadow-lg shadow-blue-900/20"
          >
            View All Services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
