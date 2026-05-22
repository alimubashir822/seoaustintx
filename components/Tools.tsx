const tools = [
  "Semrush", "Ahrefs", "BrightLocal", "Moz", "BuzzSumo",
  "Screaming Frog", "Google Analytics", "Google Search Console",
  "Surfer SEO", "Jasper AI", "Canva", "Asana",
  "Slack", "Zapier", "HubSpot", "Notion",
];

export default function Tools() {
  return (
    <section className="py-16 bg-white border-t border-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-xs text-blue-600 uppercase tracking-widest font-bold mb-2">
            Powered by Industry-Leading Tools
          </p>
          <h3 className="text-slate-900">
            16+ Premium SEO Tools in Our Stack
          </h3>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {tools.map((tool) => (
            <div
              key={tool}
              className="px-4 py-2 bg-blue-50 border border-blue-100 rounded-full text-sm font-semibold text-blue-700 hover:bg-blue-700 hover:text-white hover:border-blue-700 transition-all duration-200 cursor-default"
            >
              {tool}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
