import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Dr. Berg",
    role: "Founder, Dr. Berg Nutritionals",
    avatar: "DB",
    color: "bg-blue-500",
    text: "LocalMighty helped us so much! We are grateful for their expertise and skills. Our organic traffic has grown significantly and we're seeing real results in our local rankings.",
    stars: 5,
  },
  {
    name: "Ryan P.",
    role: "Owner, Premium Cleaning Co.",
    avatar: "RP",
    color: "bg-green-500",
    text: "LocalMighty exceeded expectations! My new service-based website is climbing search rankings and I'm getting more calls than ever. Best investment I've made for my business.",
    stars: 5,
  },
  {
    name: "Nicole T.",
    role: "Attorney at Law",
    avatar: "NT",
    color: "bg-purple-500",
    text: "They elevated my business to the first page of Google. I now consistently appear in the top 3 results for my practice areas. My client intake has doubled in just 5 months.",
    stars: 5,
  },
  {
    name: "Stephen M.",
    role: "CEO, SolarBright",
    avatar: "SM",
    color: "bg-yellow-500",
    text: "We saw our SEO soar after working with LocalMighty. We're now getting more leads through ChatGPT and AI search than we ever thought possible. Truly forward-thinking agency.",
    stars: 5,
  },
  {
    name: "Dr. Lloyd K.",
    role: "Owner, Smile Dental",
    avatar: "LK",
    color: "bg-red-500",
    text: "LocalMighty helped our dental practice grow online tremendously. We went from page 3 to consistent top-3 rankings for our highest-value keywords in under 4 months.",
    stars: 5,
  },
  {
    name: "Robert P.",
    role: "Broker, Premier Real Estate",
    avatar: "RP",
    color: "bg-indigo-500",
    text: "They delivered creative SEO strategies and high-quality backlinks that moved the needle fast. Our listings get more organic exposure and we close more deals every month.",
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block text-orange-500 text-sm font-semibold uppercase tracking-widest mb-3">
            Client Success Stories
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Real results from real businesses. Over 100 verified success stories on Upwork.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name + t.role}
              className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg hover:border-orange-100 transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-orange-400 text-orange-400" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-slate-700 text-sm leading-relaxed mb-5">&ldquo;{t.text}&rdquo;</p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 ${t.color} rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="font-semibold text-slate-900 text-sm">{t.name}</div>
                  <div className="text-xs text-slate-500">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
