import { MapPin, Bot, Star, TrendingUp, MessageSquare, MousePointerClick, Zap } from "lucide-react";

export const COMPANY = {
  name: "SEO Austin TX",
  tagline: "Austin's #1 Local SEO Agency",
  phone: "+1 (512) 555-0192",
  email: "hello@seoaustintx.com",
  address: "325 N. St. Paul Street, Suite 3100, Austin, Texas 78701",
  hours: "Monday–Friday: 8:00 AM – 7:30 PM",
};

export const services = [
  {
    slug: "local-seo",
    icon: MapPin,
    title: "Local SEO",
    shortDesc: "Dominate your local market with data-driven strategies that put you at the top of Google Maps and organic search.",
    heroHeadline: "Dominate Austin's Local Search Results",
    heroDesc: "We put Austin businesses at the top of Google Maps, Google Search, and AI-powered results — turning local searches into phone calls, bookings, and revenue.",
    color: "blue",
    benefits: [
      "Top 3 Google Maps rankings for your highest-value keywords",
      "Increased organic visibility across Austin and surrounding suburbs",
      "More phone calls, direction requests, and website visits",
      "Citation building and NAP consistency across 50+ directories",
      "Monthly reporting with full ranking transparency",
    ],
    process: [
      { step: "1", title: "Local SEO Audit", desc: "We analyze your current rankings, citations, on-page SEO, and competitor landscape to identify every opportunity." },
      { step: "2", title: "Strategy & Roadmap", desc: "We build a custom 90-day roadmap targeting your highest-value local keywords and conversion opportunities." },
      { step: "3", title: "On-Page Optimization", desc: "We optimize title tags, meta descriptions, content, schema markup, and internal linking for local relevance." },
      { step: "4", title: "Citation & Link Building", desc: "We build high-quality local citations and backlinks that signal authority and trust to Google." },
      { step: "5", title: "Track & Improve", desc: "Monthly reports, ranking updates, and continuous optimization to keep you ahead of competitors." },
    ],
  },
  {
    slug: "ai-search-optimization",
    icon: Bot,
    title: "AI Search Optimization",
    shortDesc: "Get discovered on ChatGPT, Gemini, Perplexity, and Google AI Overviews — where your next customers are searching.",
    heroHeadline: "Get Found on ChatGPT, Perplexity & Google AI",
    heroDesc: "AI search is the new battleground for local businesses. We optimize your brand to be cited and recommended by ChatGPT, Gemini, Perplexity, and Google AI Overviews.",
    color: "purple",
    benefits: [
      "Brand mentions in ChatGPT and Perplexity local recommendations",
      "Optimized for Google AI Overviews and featured snippets",
      "Entity optimization and structured data for AI comprehension",
      "Content strategy aligned with AI search query patterns",
      "Competitive advantage as most businesses ignore this channel",
    ],
    process: [
      { step: "1", title: "AI Visibility Audit", desc: "We test your current presence across ChatGPT, Perplexity, Gemini, and Google AI Overviews for your key search queries." },
      { step: "2", title: "Entity & Brand Optimization", desc: "We optimize your business entity information so AI models can accurately identify and recommend you." },
      { step: "3", title: "Content for AI Comprehension", desc: "We create structured, authoritative content that AI models recognize, trust, and cite in responses." },
      { step: "4", title: "Schema & Structured Data", desc: "We implement advanced schema markup so search engines and AI platforms understand your business context." },
      { step: "5", title: "Monitor & Refine", desc: "We track your AI search mentions monthly and refine our strategy as AI platforms evolve." },
    ],
  },
  {
    slug: "google-business-profile",
    icon: Star,
    title: "Google Business Profile",
    shortDesc: "Transform your GBP into a lead-generating machine with complete optimization across every element.",
    heroHeadline: "Turn Your Google Business Profile Into a Lead Machine",
    heroDesc: "Your Google Business Profile is your most powerful local marketing asset — and most businesses barely scratch its surface. We optimize every element to maximize calls, clicks, and conversions.",
    color: "yellow",
    benefits: [
      "Complete profile optimization across all 50+ GBP fields",
      "Strategic keyword placement in business description and posts",
      "Weekly Google Posts to drive engagement and rankings",
      "Photo optimization for maximum visual appeal and CTR",
      "Q&A management and attribute optimization",
    ],
    process: [
      { step: "1", title: "Profile Audit", desc: "We audit your current GBP for completeness, accuracy, keyword usage, and conversion optimization opportunities." },
      { step: "2", title: "Complete Optimization", desc: "We optimize every field — business name, category, description, attributes, services, and products." },
      { step: "3", title: "Photo & Visual Strategy", desc: "We guide your photo strategy for interior, exterior, team, and product shots that drive more clicks." },
      { step: "4", title: "Posts & Content Calendar", desc: "Weekly Google Posts with keyword-rich updates, offers, and news keep your profile active and ranking." },
      { step: "5", title: "Ongoing Management", desc: "We monitor insights, respond to Q&A, manage updates, and continually optimize for better performance." },
    ],
  },
  {
    slug: "local-ppc",
    icon: TrendingUp,
    title: "Local PPC Advertising",
    shortDesc: "Capture high-intent local customers with precision-targeted Google and Bing ad campaigns built for ROI.",
    heroHeadline: "Drive Immediate Leads With Local PPC",
    heroDesc: "While SEO builds your long-term foundation, Local PPC delivers leads today. We run hyper-targeted Google and Bing ad campaigns that capture your highest-intent customers right when they search.",
    color: "green",
    benefits: [
      "Same-day campaign launch with immediate lead flow",
      "Hyper-local targeting by zip code, city, and radius",
      "Google Local Service Ads (LSA) setup and management",
      "Conversion tracking for every call, form, and booking",
      "Continuous bid optimization to lower cost-per-lead",
    ],
    process: [
      { step: "1", title: "Keyword & Competitor Research", desc: "We identify the exact search terms your highest-value customers use and analyze competitor ad strategies." },
      { step: "2", title: "Campaign Architecture", desc: "We build tightly themed ad groups, compelling ad copy, and high-converting landing pages for your campaigns." },
      { step: "3", title: "Tracking Setup", desc: "We configure call tracking, form tracking, and conversion goals so you know exactly what your ads are generating." },
      { step: "4", title: "Launch & Optimize", desc: "We launch your campaigns and continuously optimize bids, ad copy, keywords, and targeting based on real data." },
      { step: "5", title: "Monthly Reporting", desc: "Clear monthly reports showing spend, impressions, clicks, calls, leads, and cost-per-acquisition." },
    ],
  },
  {
    slug: "reputation-management",
    icon: MessageSquare,
    title: "Reputation & Review Management",
    shortDesc: "Build a 5-star reputation that ranks higher, converts better, and makes competitors irrelevant.",
    heroHeadline: "Build a 5-Star Reputation That Wins More Business",
    heroDesc: "Online reviews are the #1 factor in local purchase decisions. We help Austin businesses generate more 5-star reviews, manage their reputation proactively, and turn customer feedback into a competitive advantage.",
    color: "orange",
    benefits: [
      "Automated review generation via SMS and email follow-up",
      "Professional response management for all reviews",
      "Negative review suppression and reputation repair",
      "Multi-platform coverage: Google, Yelp, Facebook, industry sites",
      "Review monitoring and real-time alerts",
    ],
    process: [
      { step: "1", title: "Reputation Audit", desc: "We analyze your current review profile across all platforms, identify gaps, and assess your reputation score." },
      { step: "2", title: "Review Generation System", desc: "We set up automated SMS and email sequences that turn happy customers into 5-star reviewers." },
      { step: "3", title: "Response Management", desc: "We craft professional responses to every review — positive and negative — that reinforce your brand." },
      { step: "4", title: "Negative Review Strategy", desc: "When negative reviews appear, we respond strategically and work to suppress them with new positive content." },
      { step: "5", title: "Ongoing Monitoring", desc: "Real-time alerts whenever a new review is posted, with weekly reputation reports and trend analysis." },
    ],
  },
  {
    slug: "conversion-rate-optimization",
    icon: MousePointerClick,
    title: "Conversion Rate Optimization",
    shortDesc: "Turn more of your existing website traffic into leads, calls, and booked appointments.",
    heroHeadline: "Convert More Visitors Into Paying Customers",
    heroDesc: "Getting traffic is only half the battle. We analyze how visitors behave on your site and systematically optimize every page, form, and CTA to convert more of them into paying customers — without spending more on ads.",
    color: "red",
    benefits: [
      "Heatmap and session recording analysis to find drop-off points",
      "Landing page redesigns focused on conversion psychology",
      "A/B testing of headlines, CTAs, forms, and layouts",
      "Page speed optimization for mobile and desktop",
      "Trust signal implementation (reviews, certifications, guarantees)",
    ],
    process: [
      { step: "1", title: "Conversion Audit", desc: "We install heatmaps, session recordings, and analytics to understand exactly how visitors interact with your site." },
      { step: "2", title: "Identify Opportunities", desc: "We pinpoint the exact pages and elements causing friction, drop-offs, and missed conversions." },
      { step: "3", title: "Hypothesis & Design", desc: "We develop data-backed hypotheses and design new page variants optimized for conversion." },
      { step: "4", title: "Test & Validate", desc: "We run A/B and multivariate tests to validate improvements with statistical confidence before full deployment." },
      { step: "5", title: "Scale & Iterate", desc: "Winning variants get deployed site-wide. We continuously test new hypotheses to compound your conversion gains." },
    ],
  },
  {
    slug: "ai-automation",
    icon: Zap,
    title: "AI Automation",
    shortDesc: "Automate your lead management, follow-up, and client communication with intelligent AI workflows.",
    heroHeadline: "Scale Your Business With AI-Powered Automation",
    heroDesc: "Never lose another lead to slow follow-up or manual bottlenecks. We build intelligent AI automation workflows that instantly engage new leads, nurture prospects, and free your team to focus on closing.",
    color: "indigo",
    benefits: [
      "Instant AI-powered lead response within 60 seconds of inquiry",
      "Automated SMS and email nurture sequences",
      "CRM integration and lead routing automation",
      "AI chatbot deployment for 24/7 lead qualification",
      "Workflow automation connecting your tools (Zapier, HubSpot, etc.)",
    ],
    process: [
      { step: "1", title: "Workflow Audit", desc: "We map your current lead journey from first contact to closed deal and identify automation opportunities." },
      { step: "2", title: "Automation Blueprint", desc: "We design a custom automation architecture using your existing tools or recommend the right stack." },
      { step: "3", title: "Build & Integrate", desc: "We build and connect your CRM, lead forms, SMS platform, email provider, and AI tools into seamless workflows." },
      { step: "4", title: "AI Chatbot Setup", desc: "We deploy and train an AI chatbot on your website to qualify leads 24/7 and book appointments automatically." },
      { step: "5", title: "Test & Launch", desc: "We stress-test every workflow, ensure all integrations fire correctly, and launch with a full handoff training." },
    ],
  },
];

export const industries = [
  { slug: "real-estate", emoji: "🏠", name: "Real Estate SEO", navLabel: "Real Estate SEO", desc: "Connect buyers and sellers in the Austin market" },
  { slug: "healthcare", emoji: "🏥", name: "Healthcare SEO", navLabel: "Healthcare SEO", desc: "Help patients find your practice when they need you most" },
  { slug: "automotive", emoji: "🚗", name: "Automotive SEO", navLabel: "Automotive SEO", desc: "Drive more customers to your dealership or repair shop" },
  { slug: "cleaning", emoji: "🧹", name: "Cleaning SEO", navLabel: "Cleaning SEO", desc: "Grow your residential and commercial cleaning clients" },
  { slug: "law-firms", emoji: "⚖️", name: "Law Firm SEO", navLabel: "Law Firm SEO", desc: "Attract high-value clients searching for legal help in Austin" },
  { slug: "roofing", emoji: "🏗️", name: "Roofing SEO", navLabel: "Roofing SEO", desc: "Generate consistent leads for roofing projects" },
  { slug: "dental", emoji: "🦷", name: "Dentist SEO", navLabel: "Dentist SEO", desc: "Fill your appointment calendar with local patients" },
  { slug: "hvac", emoji: "❄️", name: "HVAC SEO", navLabel: "HVAC SEO", desc: "Capture seasonal demand and year-round service calls" },
  { slug: "solar", emoji: "☀️", name: "Solar SEO", navLabel: "Solar SEO", desc: "Reach Austin homeowners ready to make the switch to solar" },
];

export const industryPages: Record<string, {
  slug: string;
  emoji: string;
  name: string;
  metaTitle: string;
  metaDesc: string;
  heroHeadline: string;
  heroHighlight: string;
  heroDesc: string;
  color: string;
  stats: { value: string; label: string }[];
  intro: string;
  whyMatters: { title: string; desc: string }[];
  services: { title: string; desc: string }[];
  keywords: string[];
  process: { step: string; title: string; desc: string }[];
  faqs: { q: string; a: string }[];
  caseStudy: { metric1: { value: string; label: string }; metric2: { value: string; label: string }; period: string; summary: string };
}> = {
  "real-estate": {
    slug: "real-estate",
    emoji: "🏠",
    name: "Real Estate SEO",
    metaTitle: "Real Estate SEO Austin TX — Rank Higher, Close More Deals",
    metaDesc: "SEO Austin TX helps real estate agents and brokers dominate local search in Austin. More listings found, more buyers reached, more deals closed.",
    heroHeadline: "Real Estate SEO That Fills Your Pipeline",
    heroHighlight: "Fills Your Pipeline",
    heroDesc: "Austin's real estate market is one of the most competitive in the nation. We help agents, brokers, and property managers rank at the top of Google Maps, organic search, and AI platforms — so buyers and sellers find you first.",
    color: "blue",
    stats: [
      { value: "265%", label: "Avg. Organic Traffic Growth" },
      { value: "4 Months", label: "Avg. Time to Page 1" },
      { value: "3x", label: "More Qualified Leads" },
      { value: "60 Days", label: "Results Guaranteed" },
    ],
    intro: "When someone wants to buy or sell a home in Austin, they start on Google. Whether it's 'Austin real estate agent,' 'homes for sale in Round Rock,' or 'sell my house fast Austin' — the agents on page one get the calls. We make sure that's you.",
    whyMatters: [
      { title: "Buyers Search Locally First", desc: "Over 90% of home buyers start their search online. If you're not visible on Google Maps and organic search for your target neighborhoods, you're invisible to your best prospects." },
      { title: "AI Search is the New Frontier", desc: "Buyers increasingly ask ChatGPT and Perplexity for realtor recommendations. We optimize your brand so AI platforms recommend you when buyers ask 'best real estate agent in Austin.'" },
      { title: "Competition is Fierce", desc: "Austin has thousands of licensed agents. SEO separates those who get inbound leads from those who only chase cold leads. Top 3 Google Maps results capture 70%+ of clicks." },
      { title: "Long-Term ROI", desc: "Unlike paid ads that stop the moment you stop paying, SEO compounds over time. One well-ranked page can generate dozens of leads per month for years." },
    ],
    services: [
      { title: "Google Business Profile Optimization", desc: "We fully optimize your GBP so you appear in the Map Pack for high-intent searches like 'realtor near me Austin' and neighborhood-specific queries." },
      { title: "Neighborhood & Community Pages", desc: "We build SEO-optimized neighborhood pages for every area you serve — Round Rock, Cedar Park, Pflugerville, Westlake — targeting buyer and seller searches." },
      { title: "IDX & Listing SEO", desc: "We optimize your IDX property pages and active listings to rank in Google search for property-type and price-range searches." },
      { title: "AI Search Visibility", desc: "We optimize your brand presence so ChatGPT, Perplexity, and Google AI Overviews recommend you for Austin real estate queries." },
      { title: "Review Generation", desc: "5-star Google reviews are critical for real estate trust. We implement automated follow-up sequences to turn happy clients into public endorsements." },
      { title: "Local Link Building", desc: "We build authoritative backlinks from Austin real estate publications, neighborhood blogs, and local business associations." },
    ],
    keywords: ["Austin real estate agent SEO", "realtor SEO Austin TX", "real estate agent Google Maps", "IDX SEO Austin", "Austin neighborhood SEO", "sell my house Austin"],
    process: [
      { step: "1", title: "Market & Competitor Audit", desc: "We analyze your rankings, your top competitors, and the Austin real estate search landscape to find every opportunity." },
      { step: "2", title: "Keyword & Area Mapping", desc: "We map your target neighborhoods and service areas to the exact keywords buyers and sellers use in each." },
      { step: "3", title: "On-Page & GBP Optimization", desc: "We optimize your website pages, Google Business Profile, and listing pages for maximum local relevance." },
      { step: "4", title: "Content & Link Building", desc: "We create neighborhood content, market reports, and buyer guides that rank and build your authority." },
      { step: "5", title: "Track & Scale", desc: "Monthly ranking reports, lead tracking, and continuous optimization to grow your pipeline month over month." },
    ],
    faqs: [
      { q: "How long does real estate SEO take to show results?", a: "Most real estate clients see meaningful ranking improvements within 60–90 days. Highly competitive terms like 'Austin luxury real estate agent' may take 4–6 months for top-3 positions." },
      { q: "Do you optimize for specific Austin neighborhoods?", a: "Yes — neighborhood targeting is our specialty. We create dedicated pages for every area you serve, optimized for both buyer and seller intent searches." },
      { q: "Can you help with IDX/MLS listing SEO?", a: "Absolutely. We optimize your IDX property pages and listing content so individual properties and property-type searches drive organic traffic to your site." },
      { q: "What makes real estate SEO different from other industries?", a: "Real estate SEO is hyper-local and relies heavily on neighborhood content, schema markup, and trust signals. It also has a longer conversion cycle, so content that nurtures buyers over weeks and months is essential." },
    ],
    caseStudy: {
      metric1: { value: "265%", label: "Organic Traffic Growth" },
      metric2: { value: "3x", label: "More Qualified Leads" },
      period: "6 Months",
      summary: "An Austin real estate broker struggling to compete with Zillow and large teams built a dominant local SEO presence with neighborhood-specific pages that now drive consistent organic leads.",
    },
  },

  "healthcare": {
    slug: "healthcare",
    emoji: "🏥",
    name: "Healthcare SEO",
    metaTitle: "Healthcare SEO Austin TX — Get More Patients From Google",
    metaDesc: "SEO Austin TX helps Austin clinics, doctors, and specialists rank higher on Google Maps and attract more patients from local search.",
    heroHeadline: "Healthcare SEO That Brings Patients to Your Door",
    heroHighlight: "Brings Patients to Your Door",
    heroDesc: "When Austin residents need a doctor, specialist, or clinic, they search Google first. We make sure your practice ranks at the top of every relevant local search — from 'urgent care near me' to 'best dermatologist Austin TX.'",
    color: "green",
    stats: [
      { value: "312%", label: "Avg. High-Intent Lead Growth" },
      { value: "90 Days", label: "Avg. Time to Significant Results" },
      { value: "2.8x", label: "More New Patient Inquiries" },
      { value: "60 Days", label: "Results Guaranteed" },
    ],
    intro: "Healthcare is one of the most searched local categories in Austin. Patients need a provider they can trust — and that search starts on Google. Practices that dominate local search capture patients at their highest point of intent: the moment they're actively looking for care.",
    whyMatters: [
      { title: "Patients Search Before They Call", desc: "77% of patients use search engines before booking an appointment. If you're not in the top results, that patient books with a competitor." },
      { title: "Google Maps Drives New Patients", desc: "The Google Map Pack dominates healthcare searches. Practices in the top 3 positions capture the majority of new patient inquiries from search." },
      { title: "Reviews Build Trust & Rankings", desc: "Healthcare patients read more reviews than almost any other category. A strong review profile drives both trust and Google rankings simultaneously." },
      { title: "AI Search for Healthcare is Growing", desc: "Patients increasingly ask AI platforms for provider recommendations. We optimize your practice to be cited in ChatGPT and Perplexity healthcare queries." },
    ],
    services: [
      { title: "Medical Practice GBP Optimization", desc: "We fully optimize your Google Business Profile for your specialty, location, insurance types, and patient intent keywords." },
      { title: "Service & Condition Pages", desc: "We create SEO-optimized pages for each service and condition you treat, targeting high-intent searches like 'knee replacement surgeon Austin.'" },
      { title: "HIPAA-Compliant Review Strategy", desc: "We build a review generation system that increases your 5-star reviews while maintaining full HIPAA compliance." },
      { title: "Local Citation Building", desc: "We build consistent citations across Healthgrades, Vitals, WebMD, Zocdoc, and 50+ medical directories." },
      { title: "AI Search Optimization", desc: "We optimize your content and entity data so AI platforms recommend your practice for relevant patient searches." },
      { title: "Multi-Location SEO", desc: "For practices with multiple Austin-area locations, we build a scalable SEO architecture that maximizes visibility for each." },
    ],
    keywords: ["healthcare SEO Austin", "medical practice SEO Austin TX", "doctor SEO Austin", "clinic Google Maps Austin", "patient acquisition SEO", "healthcare local SEO"],
    process: [
      { step: "1", title: "Practice SEO Audit", desc: "We audit your current rankings, GBP, citations, reviews, and website for every optimization opportunity." },
      { step: "2", title: "Patient Journey Mapping", desc: "We identify the exact search terms your ideal patients use at every stage of their care-seeking journey." },
      { step: "3", title: "On-Page Optimization", desc: "We optimize your service pages, provider bios, and location pages with local healthcare SEO best practices." },
      { step: "4", title: "Review & Reputation Strategy", desc: "We implement a HIPAA-compliant review generation system and manage your online reputation across all platforms." },
      { step: "5", title: "Measure & Grow", desc: "Monthly reporting on rankings, traffic, phone calls, and appointment requests so you see exactly what's working." },
    ],
    faqs: [
      { q: "Is healthcare SEO HIPAA compliant?", a: "Yes. We're experienced with healthcare marketing compliance. Our review strategies, content approaches, and tracking setups are designed to maintain full HIPAA compliance." },
      { q: "How do you handle multi-location medical practices?", a: "We build a dedicated SEO strategy for each location — including individual GBP profiles, location pages, and local citation profiles — while maintaining brand consistency." },
      { q: "Can SEO work for specialized practices like dermatology or orthopedics?", a: "Absolutely. Specialty practices actually benefit enormously from SEO because patients search for specific conditions and treatments. We target condition-specific and procedure-specific keywords with high conversion intent." },
      { q: "How long does healthcare SEO take?", a: "Most practices see measurable ranking improvements within 60–90 days. For competitive specialties in Austin, expect 4–6 months to reach top-3 positions for your primary keywords." },
    ],
    caseStudy: {
      metric1: { value: "312%", label: "High-Intent Lead Growth" },
      metric2: { value: "2.8x", label: "More New Patient Inquiries" },
      period: "6 Months",
      summary: "An Austin health and wellness clinic targeting competitive specialty keywords broke through to page one in 6 months, generating a consistent stream of new patient bookings.",
    },
  },

  "automotive": {
    slug: "automotive",
    emoji: "🚗",
    name: "Automotive SEO",
    metaTitle: "Automotive SEO Austin TX — More Customers for Your Shop or Dealership",
    metaDesc: "SEO Austin TX helps auto repair shops, dealerships, and automotive businesses rank higher on Google and drive more customers through the door.",
    heroHeadline: "Automotive SEO That Drives More Customers",
    heroHighlight: "Drives More Customers",
    heroDesc: "Austin drivers need auto repair, oil changes, tires, and new cars — and they find those services on Google. We put your automotive business at the top of local search, Google Maps, and AI recommendations.",
    color: "red",
    stats: [
      { value: "220%", label: "Avg. Organic Lead Growth" },
      { value: "60 Days", label: "Results Guaranteed" },
      { value: "Top 3", label: "Google Maps Positions" },
      { value: "4.9★", label: "Avg. Client Satisfaction" },
    ],
    intro: "When an Austin driver has a flat tire, needs an oil change, or is shopping for a new car, Google is their first stop. Automotive businesses that rank in the Google Map Pack capture the majority of those high-intent searches. We get you there.",
    whyMatters: [
      { title: "High-Intent Searches Drive Walk-Ins", desc: "Searches like 'oil change near me,' 'auto repair Austin,' and 'tire shop Austin TX' are extremely high-intent. People searching these terms are ready to spend money right now." },
      { title: "Google Maps is Your Showroom", desc: "For automotive businesses, the Google Map Pack is often more valuable than your website. A fully optimized GBP drives calls, direction requests, and walk-ins directly." },
      { title: "Reviews Convert Shoppers", desc: "Auto repair customers are highly review-sensitive. A practice with 200+ 5-star reviews consistently outranks and out-converts competitors with 20 reviews." },
      { title: "Service-Specific Pages Win Clicks", desc: "Dedicated pages for each service — brake repair, transmission, AC service, oil change — capture long-tail searches with high purchase intent." },
    ],
    services: [
      { title: "Automotive GBP Optimization", desc: "We optimize every element of your Google Business Profile — categories, services, photos, posts, and Q&A — for maximum Map Pack visibility." },
      { title: "Service Page SEO", desc: "We create and optimize individual pages for each service you offer, targeting specific high-intent searches in Austin and surrounding areas." },
      { title: "Review Generation System", desc: "We implement post-service follow-up sequences that turn happy customers into 5-star Google reviewers consistently." },
      { title: "Local Citation Building", desc: "We build citations across auto-specific directories like CarGurus, Yelp, RepairPal, and 50+ local directories." },
      { title: "Competitor Conquest SEO", desc: "We identify exactly how your top competitors are ranking and build a strategy to systematically overtake them." },
      { title: "AI Search Visibility", desc: "We ensure your shop appears when Austin residents ask ChatGPT or Perplexity for local automotive recommendations." },
    ],
    keywords: ["auto repair SEO Austin TX", "automotive SEO Austin", "car dealership SEO Austin", "mechanic SEO Austin", "tire shop SEO Austin", "oil change SEO near me"],
    process: [
      { step: "1", title: "Automotive SEO Audit", desc: "We assess your current Google Maps position, service page rankings, review profile, and competitive landscape." },
      { step: "2", title: "Service & Keyword Mapping", desc: "We map every service you offer to the exact search terms Austin drivers use for each one." },
      { step: "3", title: "GBP & On-Page Optimization", desc: "We optimize your GBP and every service page for local relevance and conversion." },
      { step: "4", title: "Review & Citation Campaign", desc: "We launch your review generation system and build authoritative automotive directory citations." },
      { step: "5", title: "Monitor & Improve", desc: "Monthly rank tracking, call volume monitoring, and continuous optimization to grow your customer base." },
    ],
    faqs: [
      { q: "Does SEO work for independent auto repair shops competing with chains?", a: "Absolutely. Independent shops actually have a significant advantage in local SEO because they can build genuine local authority, gather authentic reviews, and optimize for neighborhood-specific searches that chains often ignore." },
      { q: "How important are Google reviews for automotive SEO?", a: "Extremely important. Review count and rating are among the top local ranking factors. Our review generation system helps shops consistently collect 5-star reviews from satisfied customers." },
      { q: "Can you help a multi-location auto group?", a: "Yes. We build individual SEO strategies for each location while maintaining brand consistency — ensuring every location ranks strongly in its own service area." },
      { q: "How quickly can I expect more customers from SEO?", a: "Most automotive clients see increased calls and visits within 60–90 days. Our 60-day guarantee means if you don't see meaningful improvements, your next month is free." },
    ],
    caseStudy: {
      metric1: { value: "220%", label: "Organic Lead Growth" },
      metric2: { value: "Top 3", label: "Google Maps Position" },
      period: "5 Months",
      summary: "An independent Austin auto repair shop competing against national chains achieved top-3 Google Maps rankings for 12 high-value service keywords within 5 months.",
    },
  },

  "cleaning": {
    slug: "cleaning",
    emoji: "🧹",
    name: "Cleaning SEO",
    metaTitle: "Cleaning Service SEO Austin TX — Get More Residential & Commercial Clients",
    metaDesc: "SEO Austin TX helps cleaning companies rank higher on Google Maps and attract more residential and commercial cleaning clients across Austin.",
    heroHeadline: "Cleaning Service SEO That Keeps Your Schedule Full",
    heroHighlight: "Keeps Your Schedule Full",
    heroDesc: "Austin homeowners and businesses are searching for cleaning services every day. We put your cleaning company at the top of Google Maps, organic search, and AI recommendations — filling your calendar with recurring clients.",
    color: "indigo",
    stats: [
      { value: "284%", label: "Organic Traffic Growth" },
      { value: "196%", label: "Organic Lead Increase" },
      { value: "12 Months", label: "To Build to #1" },
      { value: "60 Days", label: "Results Guaranteed" },
    ],
    intro: "Cleaning is one of the most searched local services in Austin. Whether homeowners want a one-time deep clean or recurring service, businesses need office cleaning, or Airbnb hosts want turnover cleaning — they find providers on Google. Be the one they find.",
    whyMatters: [
      { title: "Recurring Revenue Starts with Google", desc: "Cleaning clients who find you on Google often become monthly recurring customers. One well-ranked keyword can generate recurring revenue for years." },
      { title: "Neighborhood Targeting is Critical", desc: "Cleaning searches are hyper-local. People search for cleaners in their specific neighborhood or zip code. We rank you for every area you serve." },
      { title: "Reviews Are Your Best Sales Team", desc: "Cleaning is a trust-based purchase. Prospects read reviews before booking. A strong review profile converts searchers to customers at a dramatically higher rate." },
      { title: "Low Competition, High ROI", desc: "Compared to law or medical SEO, cleaning SEO has lower competition and faster results — meaning you can dominate your local market relatively quickly." },
    ],
    services: [
      { title: "Cleaning GBP Optimization", desc: "We fully optimize your Google Business Profile with the right categories, service areas, keywords, and photo strategy." },
      { title: "Service Area & Neighborhood Pages", desc: "We create dedicated pages for every neighborhood and zip code you serve, targeting specific searches in each area." },
      { title: "Residential & Commercial Service Pages", desc: "Separate optimized pages for residential cleaning, commercial cleaning, deep cleaning, move-out cleaning, and Airbnb turnover." },
      { title: "Review Generation System", desc: "We automate post-service review requests via SMS and email, consistently growing your 5-star review count." },
      { title: "Local Citation Building", desc: "We build citations on HomeAdvisor, Thumbtack, Angi, Yelp, and 50+ local directories for consistent NAP and authority." },
      { title: "Conversion Rate Optimization", desc: "We optimize your booking flow so more website visitors turn into booked cleaning appointments." },
    ],
    keywords: ["cleaning service SEO Austin TX", "house cleaning SEO Austin", "commercial cleaning SEO", "maid service SEO Austin", "cleaning company Google Maps", "Airbnb cleaning SEO Austin"],
    process: [
      { step: "1", title: "Cleaning Market Audit", desc: "We analyze your current rankings, service areas, and competitors to identify your fastest-growth opportunities." },
      { step: "2", title: "Service & Area Mapping", desc: "We map every cleaning service you offer and every neighborhood you serve to targeted keywords." },
      { step: "3", title: "GBP & Website Optimization", desc: "We optimize your GBP and create service and location pages that rank and convert." },
      { step: "4", title: "Review & Citation Campaign", desc: "We launch your review generation system and build directory citations that boost your local authority." },
      { step: "5", title: "Track Bookings & Scale", desc: "We track calls, form fills, and bookings monthly — and continuously optimize to grow your recurring client base." },
    ],
    faqs: [
      { q: "How competitive is cleaning SEO in Austin?", a: "Cleaning SEO is competitive but very achievable. Unlike legal or medical SEO, most cleaning companies invest little in SEO, which means well-optimized businesses can reach top positions relatively quickly." },
      { q: "Should I target residential or commercial cleaning keywords?", a: "Both — but we recommend separate pages for each. Residential and commercial cleaning buyers have very different search behaviors, and separate optimized pages capture both audiences effectively." },
      { q: "How do you handle multi-city cleaning businesses?", a: "We create service area pages for every city and neighborhood you serve. This allows you to rank for local searches across your entire service area." },
      { q: "How important are reviews for cleaning SEO?", a: "Extremely important. Reviews are a top-3 local ranking factor and the #1 conversion driver for cleaning services. Our review generation system helps you consistently collect positive reviews." },
    ],
    caseStudy: {
      metric1: { value: "284%", label: "Organic Traffic Growth" },
      metric2: { value: "196%", label: "Lead Increase" },
      period: "12 Months",
      summary: "A local Austin cleaning company went from zero online presence to the #1 ranked cleaning service for their primary service areas, building a fully booked schedule of recurring residential and commercial clients.",
    },
  },

  "law-firms": {
    slug: "law-firms",
    emoji: "⚖️",
    name: "Law Firm SEO",
    metaTitle: "Law Firm SEO Austin TX — More Clients for Your Practice",
    metaDesc: "SEO Austin TX helps Austin law firms and attorneys rank higher on Google Maps, attract more qualified clients, and grow their practice.",
    heroHeadline: "Law Firm SEO That Brings High-Value Clients",
    heroHighlight: "Brings High-Value Clients",
    heroDesc: "Legal SEO in Austin is one of the most competitive landscapes in any industry. We help personal injury attorneys, criminal defense lawyers, family law practices, and immigration firms dominate Google Maps and capture the clients they deserve.",
    color: "purple",
    stats: [
      { value: "317%", label: "Organic Traffic Growth" },
      { value: "241%", label: "Qualified Lead Increase" },
      { value: "6 Months", label: "Avg. Time to Top 3" },
      { value: "60 Days", label: "Results Guaranteed" },
    ],
    intro: "When someone needs an attorney in Austin, they search Google. 'Austin personal injury lawyer,' 'criminal defense attorney near me,' 'divorce lawyer Austin TX' — these searches represent people ready to hire. The firms in the top 3 Google Map Pack positions get the majority of those calls.",
    whyMatters: [
      { title: "High-Value Keywords, High ROI", desc: "Legal keywords have some of the highest commercial value in any industry. Ranking for 'Austin personal injury attorney' can generate cases worth tens or hundreds of thousands of dollars." },
      { title: "Map Pack Dominates Legal Searches", desc: "Google Maps results appear above organic listings for most legal searches. Appearing in the top 3 Map Pack positions is the single highest-ROI outcome in legal SEO." },
      { title: "Reviews Drive Case Inquiries", desc: "Potential clients vet attorneys extensively. Firms with 50+ recent Google reviews significantly outperform those with fewer in both rankings and conversion rates." },
      { title: "AI Search Recommends Attorneys", desc: "Clients increasingly ask ChatGPT and Perplexity for attorney recommendations. We optimize your firm to appear in AI-generated recommendations for Austin legal queries." },
    ],
    services: [
      { title: "Practice Area Page SEO", desc: "We create and optimize dedicated pages for each practice area targeting the highest-value local keywords — PI, criminal defense, family law, immigration, estate planning." },
      { title: "Google Business Profile for Law Firms", desc: "We fully optimize your GBP with practice areas, attorney credentials, office photos, and a consistent review generation strategy." },
      { title: "Legal Citation Building", desc: "We build authoritative citations on Avvo, Justia, FindLaw, Lawyers.com, and 50+ legal and local directories." },
      { title: "Attorney Bio Optimization", desc: "We optimize individual attorney pages with credentials, bar admissions, case results, and practice area keywords that build E-E-A-T signals." },
      { title: "Review Strategy for Attorneys", desc: "We implement a compliant review generation strategy that consistently grows your Google review count within bar advertising rules." },
      { title: "AI Search for Law Firms", desc: "We position your firm to be recommended by ChatGPT and Perplexity when Austin residents ask for attorney recommendations." },
    ],
    keywords: ["law firm SEO Austin TX", "attorney SEO Austin", "personal injury lawyer SEO", "criminal defense attorney SEO Austin", "family law SEO Austin", "legal SEO Texas"],
    process: [
      { step: "1", title: "Legal SEO Audit", desc: "We audit your current rankings, GBP, citations, review profile, and competitor landscape across all practice areas." },
      { step: "2", title: "Practice Area Keyword Strategy", desc: "We identify the highest-value keywords for each practice area and map them to dedicated, optimized pages." },
      { step: "3", title: "On-Page & GBP Optimization", desc: "We optimize practice area pages, attorney bios, and your GBP for maximum local authority and relevance." },
      { step: "4", title: "Citation & Link Building", desc: "We build authoritative legal directory citations and earn backlinks from legal publications and local sources." },
      { step: "5", title: "Review Growth & Monitoring", desc: "We implement your compliant review strategy and monitor rankings, traffic, and lead volume monthly." },
    ],
    faqs: [
      { q: "How competitive is law firm SEO in Austin?", a: "Very competitive — especially for personal injury and criminal defense. However, competition also means high value. Firms that invest properly in SEO generate enormous ROI because a single case can justify months of SEO spend." },
      { q: "Do your strategies comply with Texas bar advertising rules?", a: "Yes. We're experienced with legal advertising compliance. Our content strategies, testimonial approaches, and review generation methods are designed to comply with Texas State Bar advertising rules." },
      { q: "Should each practice area have its own page?", a: "Absolutely. This is one of the most impactful things a law firm can do for SEO. Dedicated practice area pages allow you to target specific, high-intent keywords with focused, authoritative content." },
      { q: "How long does law firm SEO take to generate leads?", a: "Most firms see meaningful ranking improvements within 60–90 days. For highly competitive terms like 'Austin personal injury lawyer,' reaching top-3 positions typically takes 4–6 months of consistent work." },
    ],
    caseStudy: {
      metric1: { value: "317%", label: "Organic Traffic Growth" },
      metric2: { value: "241%", label: "Qualified Lead Increase" },
      period: "6 Months",
      summary: "An Austin personal injury law firm competing against large regional firms achieved consistent top-3 Google Map Pack rankings for their primary practice area keywords within 6 months.",
    },
  },

  "roofing": {
    slug: "roofing",
    emoji: "🏗️",
    name: "Roofing SEO",
    metaTitle: "Roofing SEO Austin TX — More Roofing Leads From Google",
    metaDesc: "SEO Austin TX helps Austin roofing companies rank higher on Google, generate more leads, and win more contracts from local search.",
    heroHeadline: "Roofing SEO That Generates High-Value Projects",
    heroHighlight: "Generates High-Value Projects",
    heroDesc: "Austin homeowners need new roofs, repairs, and replacements — and they search Google to find who does it. We put your roofing company at the top of Google Maps and organic results, generating a consistent flow of high-value leads.",
    color: "orange",
    stats: [
      { value: "284%", label: "Avg. Organic Traffic Growth" },
      { value: "3x", label: "More Roofing Project Leads" },
      { value: "90 Days", label: "Avg. to Page 1" },
      { value: "60 Days", label: "Results Guaranteed" },
    ],
    intro: "Austin's weather generates consistent roofing demand — hailstorms, heat damage, and aging roofs keep homeowners searching for roofers year-round. Roofing companies in the top 3 of Google Maps capture the lion's share of those high-value leads. We put you there.",
    whyMatters: [
      { title: "Storm Events Drive Immediate Search Spikes", desc: "After every major hailstorm, Austin sees a massive spike in roofing searches. Companies with established SEO capture those leads instantly — companies without it miss the wave entirely." },
      { title: "High Average Project Value", desc: "Roofing is one of the highest-value home services. A single lead from SEO can be worth $8,000–$25,000+. The ROI on roofing SEO is exceptional when measured per lead." },
      { title: "Service Area Coverage is Key", desc: "Roofers serve multiple Austin-area cities — Pflugerville, Round Rock, Cedar Park, Leander. We rank you in every city you serve, not just Austin proper." },
      { title: "Trust Signals Convert Leads", desc: "Homeowners investing thousands in a new roof want to trust their contractor. Strong reviews, a professional website, and top Google rankings all signal trustworthiness." },
    ],
    services: [
      { title: "Roofing GBP Optimization", desc: "We fully optimize your GBP with roofing-specific categories, services, photos of completed projects, and a review generation strategy." },
      { title: "Service Area & City Pages", desc: "We create dedicated pages for every city and suburb you serve, targeting searches like 'roofer Cedar Park TX' and 'roof replacement Pflugerville.'" },
      { title: "Roofing Service Pages", desc: "Individual optimized pages for roof replacement, roof repair, storm damage, gutters, and commercial roofing — each targeting specific high-intent searches." },
      { title: "Storm-Ready SEO Content", desc: "We create weather-related content that ranks during and after Austin storm events, capturing homeowners at the peak of their buying intent." },
      { title: "Review Generation System", desc: "Post-project review requests via SMS and email that consistently build your Google review count and rating." },
      { title: "Local Link Building", desc: "We build authoritative backlinks from Austin home improvement publications, neighborhood associations, and local business directories." },
    ],
    keywords: ["roofing SEO Austin TX", "roofer SEO Austin", "roof replacement SEO", "roofing company Google Maps", "storm damage roofing SEO", "commercial roofing SEO Austin"],
    process: [
      { step: "1", title: "Roofing Market Audit", desc: "We analyze your current rankings, service areas, and competitors to identify the fastest path to more leads." },
      { step: "2", title: "Service & Area Strategy", desc: "We map every roofing service and service area to targeted keywords with measurable search volume." },
      { step: "3", title: "GBP & Page Optimization", desc: "We optimize your GBP and build out service and city pages that rank and convert." },
      { step: "4", title: "Review & Authority Building", desc: "We launch your review system and build the authoritative backlinks that push you past competitors." },
      { step: "5", title: "Monitor & Scale", desc: "Monthly reporting on rankings, lead volume, and project value — with continuous optimization to keep growing." },
    ],
    faqs: [
      { q: "Is roofing SEO worth it for smaller roofing companies?", a: "Absolutely. Even a single additional roofing project per month from SEO can generate $10,000+ in revenue. Most roofing SEO campaigns pay for themselves within the first 1–2 months of results." },
      { q: "How do you handle storm-season SEO for roofing?", a: "We create storm-specific content and optimize for storm-related keywords that spike after Austin weather events. Companies with established authority capture those leads immediately." },
      { q: "Can you rank me in multiple Austin suburbs simultaneously?", a: "Yes — that's standard in our roofing SEO strategy. We build individual city and neighborhood pages for every area you serve." },
      { q: "How long does roofing SEO take?", a: "Most roofing clients see meaningful improvements within 60–90 days. Our 60-day guarantee means if you don't see progress, your next month is free." },
    ],
    caseStudy: {
      metric1: { value: "284%", label: "Organic Traffic Growth" },
      metric2: { value: "3x", label: "More Project Leads" },
      period: "8 Months",
      summary: "An Austin roofing contractor expanded from ranking only in central Austin to dominating Google Maps across 6 suburban cities, tripling their monthly lead volume and average project backlog.",
    },
  },

  "dental": {
    slug: "dental",
    emoji: "🦷",
    name: "Dentist SEO",
    metaTitle: "Dentist SEO Austin TX — More New Patients From Google",
    metaDesc: "SEO Austin TX helps Austin dental practices rank higher on Google Maps, attract more new patients, and fill their appointment calendar.",
    heroHeadline: "Dentist SEO That Fills Your Appointment Calendar",
    heroHighlight: "Fills Your Appointment Calendar",
    heroDesc: "Austin has hundreds of dental practices competing for the same patients. We help general dentists, cosmetic practices, orthodontists, and oral surgeons dominate Google Maps and local search — building a consistent stream of new patient appointments.",
    color: "yellow",
    stats: [
      { value: "203%", label: "Organic Traffic Growth" },
      { value: "178%", label: "New Patient Lead Growth" },
      { value: "4 Months", label: "Avg. to Page 1 Results" },
      { value: "60 Days", label: "Results Guaranteed" },
    ],
    intro: "When Austin residents need a dentist — whether it's an emergency, a new family dentist, or a cosmetic procedure — they search Google. The dental practices in the top 3 Google Map Pack positions capture the majority of those calls. We build that position for you.",
    whyMatters: [
      { title: "New Patients Come From Google First", desc: "Studies show 77% of patients use search engines to find a new dentist. Practices visible in the top local results capture patients at the exact moment they're ready to book." },
      { title: "Cosmetic Procedures Have High Search Intent", desc: "Patients searching for dental implants, Invisalign, or veneers in Austin have high purchase intent and high lifetime value. Ranking for these keywords generates exceptional ROI." },
      { title: "Reviews Are Your #1 Conversion Driver", desc: "Dental patients are exceptionally review-conscious. Practices with 100+ positive Google reviews convert prospective patients at rates 3–4x higher than those with fewer reviews." },
      { title: "AI Search Recommends Dentists", desc: "Patients increasingly ask ChatGPT and Perplexity to recommend dentists in their area. We position your practice to be cited in AI search responses for Austin dental queries." },
    ],
    services: [
      { title: "Dental GBP Optimization", desc: "We fully optimize your Google Business Profile with dental-specific categories, insurance information, procedure photos, and appointment booking integration." },
      { title: "Procedure-Specific Landing Pages", desc: "Dedicated SEO pages for each high-value procedure: dental implants, Invisalign, teeth whitening, veneers, pediatric dentistry, and emergency dental." },
      { title: "New Patient Review Strategy", desc: "We implement a post-appointment review generation system that consistently grows your 5-star Google review count." },
      { title: "Dental Citation Building", desc: "We build citations on Healthgrades, Zocdoc, WebMD, 1-800-Dentist, and 50+ dental and local directories." },
      { title: "AI Search for Dentists", desc: "We optimize your practice content and entity data so AI platforms recommend you for Austin dental searches." },
      { title: "Competitor Ranking Analysis", desc: "We analyze exactly what your top-ranking competitors are doing and build a strategy to systematically overtake them." },
    ],
    keywords: ["dentist SEO Austin TX", "dental practice SEO Austin", "Google Maps dentist Austin", "dental implants SEO", "cosmetic dentist SEO Austin", "orthodontist SEO Austin"],
    process: [
      { step: "1", title: "Dental SEO Audit", desc: "We audit your current rankings, GBP, reviews, procedure page content, and competitor landscape." },
      { step: "2", title: "Patient Intent Keyword Mapping", desc: "We identify every high-value keyword your potential patients search — from emergency dental to cosmetic procedures." },
      { step: "3", title: "GBP & Page Optimization", desc: "We optimize your GBP and build procedure-specific pages that rank and convert browsers into booked appointments." },
      { step: "4", title: "Review Growth Campaign", desc: "We implement your post-appointment review request system and manage your reputation across all platforms." },
      { step: "5", title: "Monthly Reporting & Growth", desc: "Monthly rank tracking, new patient inquiry reports, and continuous optimization to keep filling your calendar." },
    ],
    faqs: [
      { q: "How important is Google Maps for dental practices?", a: "It's your single most important local marketing asset. Most new patient searches include a Map Pack result, and practices in the top 3 positions receive the vast majority of calls and appointment requests." },
      { q: "Should I have separate pages for each dental procedure?", a: "Yes, absolutely. This is one of the highest-impact actions for dental SEO. A dedicated page for 'dental implants Austin TX' or 'Invisalign Austin' will rank far better than a single services page covering everything." },
      { q: "How do you help with Google reviews for dentists?", a: "We implement automated post-appointment review requests via SMS and email. Most practices see their review count grow significantly within the first 60–90 days." },
      { q: "Can you help a dental practice with multiple Austin locations?", a: "Yes. We build individual GBP profiles, location pages, and citation profiles for each location, ensuring each one ranks strongly in its immediate neighborhood." },
    ],
    caseStudy: {
      metric1: { value: "203%", label: "Organic Traffic Growth" },
      metric2: { value: "178%", label: "New Patient Lead Growth" },
      period: "4 Months",
      summary: "An Austin dental practice that relied almost entirely on referrals built a predictable stream of new patient appointments from Google Search and Maps within just 4 months.",
    },
  },

  "hvac": {
    slug: "hvac",
    emoji: "❄️",
    name: "HVAC SEO",
    metaTitle: "HVAC SEO Austin TX — More Service Calls & Installations",
    metaDesc: "SEO Austin TX helps Austin HVAC companies rank higher on Google, capture more service calls, and win more AC installation and replacement jobs.",
    heroHeadline: "HVAC SEO That Keeps Your Trucks Running",
    heroHighlight: "Keeps Your Trucks Running",
    heroDesc: "Austin's heat means year-round HVAC demand. Whether homeowners need emergency AC repair in August or a new system installation in spring, they search Google first. We make sure they find you — not your competitors.",
    color: "blue",
    stats: [
      { value: "240%", label: "Avg. Call Volume Growth" },
      { value: "Top 3", label: "Google Maps Positions" },
      { value: "3x", label: "More Installation Leads" },
      { value: "60 Days", label: "Results Guaranteed" },
    ],
    intro: "Austin summers are brutal. When an AC breaks down, homeowners search Google immediately for emergency HVAC service. The company that appears in the top 3 of Google Maps gets that call. We build and maintain those top positions for HVAC companies across Austin.",
    whyMatters: [
      { title: "Emergency Searches Have the Highest Intent", desc: "'AC repair near me,' 'HVAC emergency Austin,' and 'AC not cooling Austin' are among the highest-intent searches in any local industry. These searchers need a technician now." },
      { title: "Seasonal SEO Compounds Year-Round", desc: "Austin HVAC demand peaks in summer and during mild weather for system replacements. We optimize for both emergency and seasonal intent to maximize your lead flow year-round." },
      { title: "Service Agreements Start with Google", desc: "Homeowners searching for HVAC companies often become long-term service agreement customers. A single Google-generated lead can be worth thousands in lifetime value." },
      { title: "Local Service Ads Amplify SEO", desc: "Google's Local Service Ads show above everything else for HVAC searches. We help you qualify and optimize for LSA alongside your organic SEO for maximum search real estate." },
    ],
    services: [
      { title: "HVAC GBP Optimization", desc: "We fully optimize your Google Business Profile with HVAC categories, service types, emergency availability, photos, and weekly posts." },
      { title: "Emergency & Service Pages", desc: "Dedicated pages for emergency AC repair, AC installation, heating repair, heat pump installation, and maintenance plans — each targeting specific high-intent searches." },
      { title: "City & Suburb Targeting", desc: "We rank you across Austin, Round Rock, Cedar Park, Pflugerville, Georgetown, Leander, and every suburb you serve." },
      { title: "Local Service Ads (LSA) Setup", desc: "We help you qualify for and optimize Google Local Service Ads, which appear at the very top of HVAC search results." },
      { title: "Review Generation System", desc: "Post-service SMS and email review requests that consistently build your Google review count and average rating." },
      { title: "AI Search Optimization", desc: "We ensure your HVAC company is recommended when Austin residents ask AI platforms for heating and cooling service providers." },
    ],
    keywords: ["HVAC SEO Austin TX", "AC repair SEO Austin", "HVAC company Google Maps Austin", "air conditioning SEO Austin", "heating and cooling SEO Austin", "HVAC contractor SEO"],
    process: [
      { step: "1", title: "HVAC Market Audit", desc: "We assess your current rankings, GBP, service area coverage, and competitor positions for your most valuable keywords." },
      { step: "2", title: "Emergency & Seasonal Keyword Strategy", desc: "We map both emergency intent keywords and seasonal replacement/installation keywords to your service pages." },
      { step: "3", title: "GBP & Page Optimization", desc: "We optimize your GBP and create individual service and city pages that rank year-round and surge during peak seasons." },
      { step: "4", title: "LSA Setup & Review Campaign", desc: "We set up your Local Service Ads, launch your review system, and build the local citations that boost your authority." },
      { step: "5", title: "Seasonal Monitoring & Scaling", desc: "We proactively scale your content and optimization ahead of Austin's peak HVAC seasons to maximize lead capture." },
    ],
    faqs: [
      { q: "Should I invest in HVAC SEO or just run Google Ads?", a: "Both are valuable but serve different purposes. Ads deliver immediate leads but stop when you stop paying. SEO builds a compounding asset that generates leads at a decreasing cost-per-lead over time. We recommend both for maximum market coverage." },
      { q: "Can you help me rank for emergency HVAC searches?", a: "Yes — and this is one of our specialties. We optimize for high-intent emergency searches like 'AC repair near me' and 'HVAC emergency Austin' which drive immediate, high-value calls." },
      { q: "What are Google Local Service Ads and should I use them?", a: "LSAs appear above all other results for HVAC searches and show a Google Guaranteed badge. They're pay-per-lead and extremely effective for HVAC companies. We help you qualify and optimize for them alongside your organic SEO." },
      { q: "How quickly will HVAC SEO generate more service calls?", a: "Most HVAC clients see increased call volume within 60–90 days. Our 60-day guarantee means if you don't see meaningful improvements, your next month is free." },
    ],
    caseStudy: {
      metric1: { value: "240%", label: "Call Volume Growth" },
      metric2: { value: "3x", label: "More Installation Leads" },
      period: "6 Months",
      summary: "An Austin HVAC company serving the metro area expanded their Google Maps visibility across 8 suburbs and tripled their AC installation lead volume ahead of Austin's peak summer season.",
    },
  },

  "solar": {
    slug: "solar",
    emoji: "☀️",
    name: "Solar SEO",
    metaTitle: "Solar SEO Austin TX — More Solar Installation Leads From Google",
    metaDesc: "SEO Austin TX helps Austin solar companies rank higher on Google Maps, attract homeowners researching solar, and close more installations.",
    heroHeadline: "Solar SEO That Connects You With Ready Buyers",
    heroHighlight: "Connects You With Ready Buyers",
    heroDesc: "Austin homeowners are increasingly searching for solar installation options. We help solar companies dominate Google Maps, organic search, and AI platforms — capturing the high-intent leads that are ready to go solar.",
    color: "yellow",
    stats: [
      { value: "450%", label: "Google Maps Visibility Growth" },
      { value: "220%", label: "AI Search Lead Growth" },
      { value: "8 Months", label: "To Build Dominant Presence" },
      { value: "60 Days", label: "Results Guaranteed" },
    ],
    intro: "Solar is one of the fastest-growing home improvement categories in Austin. Homeowners are actively researching solar installation costs, incentives, and providers. The solar companies that appear at the top of those searches — including AI platforms like ChatGPT — capture leads that are already educated and ready to buy.",
    whyMatters: [
      { title: "Solar Buyers Research Extensively", desc: "Solar is a high-consideration, high-investment purchase. Buyers spend weeks researching before making contact. SEO content that educates buyers during that research phase positions you as the trusted expert." },
      { title: "AI Search is Critical for Solar", desc: "We've seen solar clients generate significant leads from ChatGPT and Perplexity recommendations. Homeowners ask AI platforms 'best solar company in Austin' — we make sure the answer is you." },
      { title: "Incentive & Cost Keywords Convert", desc: "Keywords like 'solar panel cost Austin TX,' 'Texas solar incentives 2026,' and 'solar ROI Austin' attract buyers at peak decision-making moments." },
      { title: "Competition is Growing Fast", desc: "More solar companies are entering Austin every year. Those who establish SEO dominance now will maintain a significant advantage over late entrants." },
    ],
    services: [
      { title: "Solar GBP Optimization", desc: "We optimize your Google Business Profile for solar-specific categories, service areas, project photos, and customer reviews." },
      { title: "Solar Cost & Incentive Pages", desc: "High-converting pages targeting 'solar panel cost Austin,' 'Texas solar tax credit,' and 'solar ROI calculator' — capturing buyers in the research phase." },
      { title: "AI Search Optimization for Solar", desc: "We optimize your brand and content so ChatGPT, Perplexity, and Google AI Overviews recommend you for Austin solar queries." },
      { title: "Review Generation System", desc: "Post-installation review requests that build your Google review count and showcase completed project results." },
      { title: "Educational Content Strategy", desc: "Blog posts and guides that rank for research-phase solar queries and establish your authority during the buyer's journey." },
      { title: "City & County Targeting", desc: "We rank you across Austin, Travis County, and every surrounding county where you install solar systems." },
    ],
    keywords: ["solar SEO Austin TX", "solar company SEO Austin", "solar installer SEO Texas", "solar panel cost Austin", "Texas solar incentives SEO", "solar AI search optimization"],
    process: [
      { step: "1", title: "Solar Market Audit", desc: "We assess your current visibility on Google, Bing, and AI platforms against your top Austin solar competitors." },
      { step: "2", title: "Buyer Journey Keyword Mapping", desc: "We map keywords from initial research ('how does solar work') through decision ('best solar company Austin') to capture buyers at every stage." },
      { step: "3", title: "GBP & Page Optimization", desc: "We optimize your GBP and create cost, incentive, and service pages that rank and convert researching buyers." },
      { step: "4", title: "AI Search & Content Strategy", desc: "We build content and entity optimization that gets your brand cited on ChatGPT, Perplexity, and Google AI Overviews." },
      { step: "5", title: "Track & Scale", desc: "Monthly reporting on Google rankings, AI search mentions, lead volume, and installation pipeline value." },
    ],
    faqs: [
      { q: "How important is AI search for solar companies?", a: "Increasingly important. We've seen solar clients generate significant leads directly from ChatGPT and Perplexity recommendations as homeowners use AI to research major home improvements. Getting ahead of this trend now provides a significant competitive advantage." },
      { q: "What keywords should a solar company target in Austin?", a: "A mix of transactional ('solar installation Austin TX'), research ('solar panel cost Austin'), and incentive-related ('Texas solar tax credit 2026') keywords. Each requires a different content approach to capture buyers at different stages." },
      { q: "How long does solar SEO take to generate leads?", a: "Most solar clients see meaningful traffic improvements within 60–90 days. Building dominant AI search presence takes 4–6 months of consistent content and entity optimization." },
      { q: "Can you help solar companies targeting specific Austin suburbs?", a: "Yes. We create city and county-specific pages for every area you install solar systems — from Austin proper to Round Rock, Cedar Park, Georgetown, and beyond." },
    ],
    caseStudy: {
      metric1: { value: "450%", label: "Google Maps Visibility" },
      metric2: { value: "220%", label: "AI Search Leads" },
      period: "8 Months",
      summary: "An Austin solar installer became the go-to brand for solar recommendations on both Google Maps and AI platforms like ChatGPT, generating leads from channels their competitors weren't even aware of.",
    },
  },
};

export const caseStudies = [
  {
    slug: "cleaning-business",
    industry: "Cleaning Business",
    period: "12 Months",
    metric1: { label: "Organic Traffic Growth", value: "284%" },
    metric2: { label: "Organic Leads Increase", value: "196%" },
    color: "blue",
    summary: "A local cleaning company came to us with zero organic presence. Within 12 months we built them to #1 in Austin for their core service keywords.",
  },
  {
    slug: "law-firm",
    industry: "Law Firm",
    period: "6 Months",
    metric1: { label: "Organic Traffic Growth", value: "317%" },
    metric2: { label: "Qualified Leads Increase", value: "241%" },
    color: "purple",
    summary: "A personal injury law firm struggling to compete with large firms now consistently appears in the top 3 Google Map Pack results.",
  },
  {
    slug: "dental-clinic",
    industry: "Dental Clinic",
    period: "4 Months",
    metric1: { label: "Organic Traffic Growth", value: "203%" },
    metric2: { label: "New Patient Leads", value: "178%" },
    color: "green",
    summary: "A dental practice that relied solely on referrals built a predictable stream of new patient appointments from Google Search and Maps.",
  },
  {
    slug: "ecommerce",
    industry: "E-Commerce",
    period: "6 Months",
    metric1: { label: "Organic Revenue Growth", value: "389%" },
    metric2: { label: "Monthly Transactions", value: "+2.4K" },
    color: "orange",
    summary: "An Austin-based e-commerce store expanded its organic reach across Texas, tripling revenue without increasing ad spend.",
  },
  {
    slug: "health-wellness",
    industry: "Health & Wellness",
    period: "6 Months",
    metric1: { label: "Organic Traffic Growth", value: "265%" },
    metric2: { label: "High-Intent Leads", value: "312%" },
    color: "red",
    summary: "A health and wellness clinic targeting competitive Austin keywords broke through to page one in just 6 months.",
  },
  {
    slug: "solar-company",
    industry: "Solar Company",
    period: "8 Months",
    metric1: { label: "Google Maps Visibility", value: "450%" },
    metric2: { label: "Leads via AI Search", value: "220%" },
    color: "yellow",
    summary: "A solar installer became the go-to brand in Austin for solar recommendations on both Google and AI search platforms.",
  },
];

export const blogPosts = [
  {
    slug: "solar-local-seo-2026",
    category: "Solar SEO",
    title: "Solar Company Local SEO 2026: Rank Higher on Google Maps and AI Search",
    excerpt: "Learn the proven strategies solar companies use to dominate Google Maps, outrank competitors, and capture leads from AI search platforms.",
    readTime: "8 min read",
    date: "April 15, 2026",
    content: `The solar industry in Austin is booming — and so is the competition for local search rankings. In 2026, winning the local SEO game for your solar company means more than just ranking on Google. It means appearing in ChatGPT conversations, Perplexity recommendations, and Google AI Overviews.

## Why Local SEO Matters More Than Ever for Solar Companies

When a homeowner decides to go solar, their first move is a Google search. Studies show that 97% of consumers use the internet to find local businesses, and solar is no exception. The businesses that appear in the Google Map Pack — those top 3 local listings — capture the lion's share of clicks and calls.

## Key Strategies for 2026

### 1. Google Business Profile Optimization
Your GBP is your most powerful local ranking asset. Make sure your business name, address, and phone number are accurate. Add high-quality photos of your installations, complete all service categories, and post weekly updates.

### 2. Local Keyword Strategy
Target keywords like "solar installation Austin TX," "solar panels Austin," and "solar company near me." Don't forget long-tail variants like "best solar installer in Round Rock" or "solar panel cost Austin 2026."

### 3. AI Search Optimization
ChatGPT and Perplexity are increasingly used for home improvement research. We've seen solar clients get featured in AI responses by building comprehensive FAQ content that directly answers common solar questions.

### 4. Review Generation
Solar is a high-consideration purchase. Buyers read reviews extensively. A systematic review generation process can dramatically accelerate your Google Maps ranking and conversion rate.

## The Bottom Line

Solar companies that invest in local SEO in 2026 are building a sustainable lead pipeline that doesn't depend on expensive paid ads. Start with your GBP, build local citations, and create content that answers the questions Austin homeowners are actually asking.`,
  },
  {
    slug: "local-keyword-research-guide",
    category: "Strategy",
    title: "Local Keyword Research: A Step-by-Step Guide for Small Businesses (2026)",
    excerpt: "Discover how to find the exact keywords your local customers are searching for and build a strategy that drives real leads.",
    readTime: "12 min read",
    date: "April 8, 2026",
    content: `Keyword research is the foundation of any successful local SEO campaign. Get it right and you're targeting the exact searches your best customers make. Get it wrong and you're optimizing for traffic that never converts.

## What Makes Local Keyword Research Different

Local keyword research differs from general SEO research in one critical way: intent. Local searchers aren't just looking for information — they're looking for businesses they can call, visit, or hire today.

## Step 1: Seed Keywords

Start with your core service + location combinations:
- "plumber Austin TX"
- "emergency plumber Austin"
- "plumber near me Austin"

## Step 2: Use Google's Suggestions

Type your seed keywords into Google and note the autocomplete suggestions. These are real queries people are searching for. Also check the "People Also Ask" and "Related Searches" sections at the bottom of the page.

## Step 3: Competitor Analysis

Use tools like Semrush or Ahrefs to see what keywords your top-ranking competitors are targeting. If they're ranking for a keyword and driving traffic, it's worth targeting.

## Step 4: Categorize by Intent

Sort your keywords into three buckets:
- **Transactional** ("hire plumber Austin") — highest priority
- **Informational** ("how much does a plumber cost in Austin") — blog content
- **Navigational** ("ABC Plumbing Austin") — brand searches

## Step 5: Map Keywords to Pages

Each page on your site should target a primary keyword and 2-3 secondary keywords. Don't cannibalize by targeting the same keyword on multiple pages.`,
  },
  {
    slug: "local-seo-dentists-2026",
    category: "Dental SEO",
    title: "Local SEO for Dentists 2026: The Complete Patient Acquisition Guide",
    excerpt: "How dental practices can leverage Google Maps, reviews, and AI search to fill their appointment calendar consistently.",
    readTime: "10 min read",
    date: "April 1, 2026",
    content: `Dental practices live and die by their local visibility. When someone has a toothache at 10pm or is new to Austin and needs a dentist, they turn to Google. The practices that appear in the top 3 of the Google Map Pack get the majority of those calls.

## The Dental SEO Opportunity in Austin

Austin's population has grown by over 30% in the last decade. New residents need new dentists. Practices that dominate local search capture this ongoing influx of potential lifetime patients.

## Core Pillars of Dental SEO

### Google Business Profile
Your GBP is non-negotiable. It needs to be fully optimized with accurate hours, services, payment options, and a strong photo gallery. Weekly posts about dental tips, patient testimonials, and promotions keep it active and ranking.

### On-Page Local SEO
Each service you offer (general dentistry, cosmetic dentistry, dental implants, orthodontics) deserves its own optimized page targeting local keywords like "dental implants Austin TX."

### Reviews and Reputation
Dental is one of the most review-sensitive industries. A systematic approach to generating Google reviews — asking at checkout, follow-up SMS, email sequences — can transform your practice's visibility and conversion rate.

### AI Search Presence
Patients increasingly ask ChatGPT and Perplexity for dentist recommendations. Building comprehensive FAQ content about your procedures, pricing, and what to expect positions your practice for AI citations.`,
  },
  {
    slug: "local-seo-pricing-2026",
    category: "Pricing",
    title: "Local SEO Pricing: How Much Does It Cost in 2026?",
    excerpt: "A transparent breakdown of local SEO pricing, what you should expect to pay, and how to evaluate ROI before signing a contract.",
    readTime: "7 min read",
    date: "March 25, 2026",
    content: `One of the most common questions we get from Austin business owners is: "How much does local SEO cost?" The honest answer is: it depends. But in this guide, we'll give you a transparent framework for understanding what you're paying for and what you should expect in return.

## Local SEO Pricing Tiers

### Basic ($500–$1,000/month)
Suitable for very low-competition local markets or businesses just starting out. Typically includes GBP optimization, basic citation building, and monthly reporting. You'll get limited results in competitive markets like Austin.

### Standard ($1,000–$2,500/month)
The sweet spot for most Austin small businesses. Includes comprehensive on-page optimization, citation building, content creation, and active link building. Expect meaningful ranking improvements within 60–90 days.

### Premium ($2,500–$5,000+/month)
For businesses in highly competitive industries (law firms, dental, medical, real estate) or those targeting multiple locations. Includes advanced content strategy, digital PR, and competitive link acquisition.

## What Drives the Price?

- **Competition level**: Ranking for "Austin personal injury lawyer" costs more than "Austin dog groomer"
- **Scope of services**: GBP-only vs. full-service SEO
- **Agency quality**: Offshore agencies charge $200/month; premium Austin agencies charge $2,000+
- **Number of locations**: Multi-location businesses require significantly more work

## Evaluating ROI

Before signing any SEO contract, calculate your customer lifetime value. If the average new customer is worth $5,000 and SEO generates 10 new customers per month, a $2,000/month SEO investment has an ROI of 2,400%.`,
  },
  {
    slug: "seo-architects-2026",
    category: "Architecture SEO",
    title: "SEO for Architects: The 2026 Visibility and Client Acquisition System",
    excerpt: "Build a pipeline of high-value clients by ranking for the right local search terms and establishing authority in your market.",
    readTime: "9 min read",
    date: "March 18, 2026",
    content: `Architecture firms in Austin face a unique SEO challenge: the sales cycle is long, project values are high, and clients research extensively before making contact. Your SEO strategy needs to reflect this reality.

## The Architecture Firm SEO Difference

Unlike a plumber or dentist where someone might call the first business they find, architecture clients do weeks or months of research. They'll read your blog, look at your portfolio, check your reviews, and compare you to competitors.

This means your SEO strategy needs to:
1. Get you found for the right initial search queries
2. Build authority and trust through high-quality content
3. Showcase your portfolio to convert researchers into inquiries

## Keyword Strategy for Architecture Firms

Target a mix of service and project-type keywords:
- "residential architect Austin TX"
- "custom home architect Austin"
- "commercial architect Austin"
- "home addition architect near me"

## Portfolio SEO

Each project in your portfolio is an SEO opportunity. Create dedicated case study pages with:
- High-quality photography
- Project description using local keywords
- Client testimonial
- Technical specifications (square footage, budget range, timeline)

## Content Marketing for Architects

Blog content that positions you as an authority:
- "How to Choose an Architect in Austin"
- "What Does a Custom Home Design Cost in Austin?"
- "The Austin Building Permit Process Explained"`,
  },
  {
    slug: "law-firm-local-seo-2026",
    category: "Law Firm SEO",
    title: "Law Firm Local SEO: The 2026 Complete Guide",
    excerpt: "Everything attorneys need to know to dominate local search, attract qualified clients, and build an unbeatable online presence.",
    readTime: "11 min read",
    date: "March 11, 2026",
    content: `Law firm SEO in Austin is one of the most competitive local SEO landscapes in any industry. Personal injury, criminal defense, family law, and immigration attorneys are all fighting for the same top-3 Google Map Pack positions.

## Why Law Firm SEO Is Different

Legal SEO carries higher stakes than most industries:
- **High keyword competition**: Law keywords have some of the highest CPCs in Google Ads, which means organic rankings are extremely valuable
- **Trust requirements**: Potential clients are making life-changing decisions; they need to trust you before calling
- **Local bar rules**: Your content must comply with state bar advertising rules

## The Three Pillars of Law Firm Local SEO

### 1. Google Business Profile Dominance
The Map Pack dominates legal searches. Fully optimize your GBP with your practice areas, office photos, attorney bios, and a steady stream of 5-star reviews. Weekly posts discussing legal topics signal relevance to Google.

### 2. Practice Area Pages
Each practice area deserves a dedicated, comprehensive page targeting local keywords. "Austin personal injury lawyer," "Austin DWI attorney," "Austin family law attorney" — these should each have 1,500+ word pages with rich local relevance signals.

### 3. Review Strategy
Lawyers with 50+ recent Google reviews dramatically outperform those with fewer. Build a systematic review generation process with your satisfied clients. One simple follow-up email asking for a review can transform your profile.

## The E-E-A-T Factor

Google's helpful content guidelines emphasize Experience, Expertise, Authoritativeness, and Trust. For law firms, this means:
- Attorney bios with credentials, bar admissions, and years of experience
- Client success stories (compliant with bar rules)
- Third-party coverage and citations from legal publications`,
  },
];
