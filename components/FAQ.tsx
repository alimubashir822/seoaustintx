"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "What makes SEO Austin TX different from other SEO agencies?",
    a: "We combine deep local SEO expertise with next-gen AI search optimization. While other agencies focus only on Google, we get you visible on ChatGPT, Perplexity, Gemini, and Google AI Overviews — where more and more local searches are happening. Plus, we back our work with a 60-day performance guarantee.",
  },
  {
    q: "How does AI search optimization benefit my local business?",
    a: "AI search platforms like ChatGPT and Perplexity are increasingly being used for local business recommendations. When someone asks 'best dentist near me' or 'top HVAC company in Austin,' you want to appear. We optimize your online presence so AI models cite and recommend your business.",
  },
  {
    q: "How long does it take to see results from local SEO?",
    a: "Most clients see meaningful improvements in rankings and traffic within 60–90 days. For competitive markets, 3–6 months is typical for top-3 Google Maps rankings. Our 60-day guarantee means if you don't see meaningful progress, your next month is free.",
  },
  {
    q: "What is your 60-day guarantee exactly?",
    a: "Simple: if we don't show meaningful improvements in your rankings, traffic, or leads within 60 days of starting, your next month of service is completely free. No hoops to jump through, no fine print — we stand behind our work.",
  },
  {
    q: "Do you offer Google Ads and PPC services?",
    a: "Yes! We offer Local Search Advertising (PPC) on Google and Bing as part of our full-service offering. We create highly targeted local campaigns designed to capture high-intent customers in your service area and drive immediate leads.",
  },
  {
    q: "How do you measure the success of your SEO campaigns?",
    a: "We track a full suite of KPIs: keyword rankings, Google Maps pack positions, organic traffic, website conversions, phone calls, form submissions, and leads generated. You get regular reports with full transparency into what's moving and why.",
  },
  {
    q: "Do you offer reputation management services?",
    a: "Absolutely. Review management is deeply integrated into our local SEO strategy. We help you generate more 5-star reviews, respond to feedback professionally, and build the online reputation that drives both rankings and customer trust.",
  },
  {
    q: "Is there a long-term contract?",
    a: "No. We operate on flexible month-to-month agreements. We believe in earning your business through results, not locking you in. Most clients stay with us long-term because they see consistent ROI.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block text-blue-700 text-sm font-bold uppercase tracking-widest mb-3 bg-blue-50 px-4 py-1.5 rounded-full">FAQ</span>
          <h2 className="text-slate-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-slate-600">
            Everything you need to know before getting started.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`border rounded-2xl overflow-hidden transition-all duration-200 ${
                openIndex === index
                  ? "border-blue-300 shadow-md shadow-blue-900/8"
                  : "border-gray-200 hover:border-blue-200"
              }`}
            >
              <button
                className={`w-full flex items-center justify-between gap-4 px-6 py-4 text-left transition-colors ${
                  openIndex === index ? "bg-blue-50" : "hover:bg-slate-50"
                }`}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                aria-expanded={openIndex === index}
              >
                <span className={`font-semibold text-sm sm:text-base ${openIndex === index ? "text-blue-700" : "text-slate-900"}`}>
                  {faq.q}
                </span>
                <ChevronDown
                  className={`w-5 h-5 flex-shrink-0 transition-transform duration-200 ${
                    openIndex === index ? "rotate-180 text-blue-600" : "text-slate-400"
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-blue-100 pt-4 bg-blue-50/50">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
