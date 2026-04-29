"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [subscribed, setSubscribed] = useState(false);

  if (subscribed) {
    return (
      <p className="text-green-600 font-semibold text-sm">
        ✓ You&apos;re subscribed! Check your inbox for a confirmation.
      </p>
    );
  }

  return (
    <form
      className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
      onSubmit={(e) => { e.preventDefault(); setSubscribed(true); }}
    >
      <input
        type="email"
        required
        placeholder="Enter your email address"
        className="flex-1 px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent"
      />
      <button
        type="submit"
        className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm whitespace-nowrap"
      >
        Subscribe Free
      </button>
    </form>
  );
}
