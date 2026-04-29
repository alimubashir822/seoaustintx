const tools = [
  "Semrush", "Ahrefs", "BrightLocal", "Moz", "BuzzSumo",
  "Screaming Frog", "Google Analytics", "Google Search Console",
  "Surfer SEO", "Jasper AI", "Canva", "Asana",
  "Slack", "Zapier", "HubSpot", "Notion",
];

export default function Tools() {
  return (
    <section className="py-16 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-sm text-slate-500 uppercase tracking-widest font-semibold mb-2">
            Powered by Industry-Leading Tools
          </p>
          <h3 className="text-xl font-bold text-slate-900">
            16+ Premium SEO Tools in Our Stack
          </h3>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {tools.map((tool) => (
            <div
              key={tool}
              className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-sm font-medium text-slate-700 hover:border-orange-300 hover:bg-orange-50 hover:text-orange-700 transition-colors cursor-default"
            >
              {tool}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
