"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { COMPANY } from "@/lib/data";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left column */}
          <div>
            <span className="inline-block text-orange-400 text-sm font-semibold uppercase tracking-widest mb-3">Get Started</span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to Dominate Austin Local Search?</h2>
            <p className="text-lg text-slate-300 mb-8">
              Book a free strategy call and we&apos;ll show you exactly where you&apos;re leaving leads on the table — and how to capture them.
            </p>

            <div className="space-y-5">
              {[
                { icon: Phone, label: "Phone", value: COMPANY.phone, href: `tel:${COMPANY.phone}` },
                { icon: Mail, label: "Email", value: COMPANY.email, href: `mailto:${COMPANY.email}` },
                { icon: MapPin, label: "Office", value: COMPANY.address, href: null },
                { icon: Clock, label: "Hours", value: COMPANY.hours, href: null },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-orange-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-orange-500" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-0.5">{item.label}</div>
                      {item.href ? (
                        <a href={item.href} className="text-white hover:text-orange-400 transition-colors font-medium">
                          {item.value}
                        </a>
                      ) : (
                        <span className="text-slate-300 font-medium">{item.value}</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right column - Form */}
          <div className="bg-white rounded-2xl p-8 text-slate-900">
            {submitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">✓</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Message Sent!</h3>
                <p className="text-slate-600">
                  Thank you for reaching out. We&apos;ll contact you within 1 business day to schedule your free strategy call.
                </p>
              </div>
            ) : (
              <>
                <h3 className="text-xl font-bold mb-6">Book Your Free Strategy Call</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wider">Full Name *</label>
                      <input type="text" required placeholder="John Smith" className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wider">Email Address *</label>
                      <input type="email" required placeholder="john@business.com" className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all" />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wider">Phone Number</label>
                      <input type="tel" placeholder="+1 (512) 000-0000" className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wider">Website URL</label>
                      <input type="url" placeholder="https://yourbusiness.com" className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wider">Industry</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all text-slate-700">
                      <option value="">Select your industry...</option>
                      <option>Law Firm</option>
                      <option>Dental Clinic</option>
                      <option>Real Estate</option>
                      <option>Roofing</option>
                      <option>Cleaning Services</option>
                      <option>Healthcare</option>
                      <option>Automotive</option>
                      <option>HVAC</option>
                      <option>Solar</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wider">Tell Us About Your Goals</label>
                    <textarea rows={3} placeholder="What are your main SEO challenges or goals?" className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all resize-none" />
                  </div>

                  <button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-xl text-base transition-colors shadow-lg shadow-orange-500/25">
                    Claim My Free Strategy Call →
                  </button>
                  <p className="text-xs text-slate-400 text-center">No commitment required. 100% free consultation.</p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
