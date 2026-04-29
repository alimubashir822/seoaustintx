const stats = [
  { value: "500+", label: "Local Businesses Served" },
  { value: "312%", label: "Avg. Organic Traffic Growth" },
  { value: "47K+", label: "Leads Generated" },
  { value: "$28M+", label: "Revenue Driven for Clients" },
];

export default function Stats() {
  return (
    <section className="bg-orange-500 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-orange-100 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
