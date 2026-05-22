import { TrendingUp } from "lucide-react";

const stats = [
  { value: "500+", label: "Local Businesses Served" },
  { value: "312%", label: "Avg. Organic Traffic Growth" },
  { value: "47K+", label: "Leads Generated" },
  { value: "$28M+", label: "Revenue Driven for Clients" },
];

export default function Stats() {
  return (
    <section className="bg-growth py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-2 mb-8">
          <TrendingUp className="w-5 h-5 text-green-300" />
          <p className="text-green-200 text-sm font-semibold uppercase tracking-widest">Proven Growth Results</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center group">
              <div className="text-3xl sm:text-4xl font-bold text-white mb-1 group-hover:scale-105 transition-transform duration-200">
                {stat.value}
              </div>
              <div className="text-sm text-green-100 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
