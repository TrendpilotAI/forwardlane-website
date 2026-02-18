import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore ForwardLane's AI product suite: Second-Opinion medical AI, FlipMyEra ebook creator, Trendpilot trend aggregation, and NarrativeReactor content engine.",
  openGraph: {
    title: "ForwardLane Products",
    description: "Four AI products solving real problems across industries.",
  },
};

const products = [
  {
    id: "second-opinion",
    name: "Second-Opinion",
    tagline: "AI-Powered Medical Decision Support",
    icon: "🏥",
    gradient: "from-blue-600 to-cyan-500",
    description:
      "Getting a medical second opinion shouldn't require weeks of waiting and thousands of dollars. Second-Opinion uses AI to synthesize medical literature, clinical guidelines, and patient-specific data to provide evidence-based decision support in minutes.",
    features: [
      "Analyzes symptoms against millions of clinical studies",
      "Provides evidence-ranked differential diagnoses",
      "Summarizes treatment options with pros, cons, and outcomes data",
      "HIPAA-compliant architecture built for healthcare",
      "Designed to augment — never replace — physician judgment",
    ],
    audience: "Patients seeking clarity, clinicians wanting a faster literature review, health systems reducing diagnostic variability.",
  },
  {
    id: "flipmyera",
    name: "FlipMyEra",
    tagline: "Transform Your Expertise into Professional Ebooks",
    icon: "📚",
    gradient: "from-purple-600 to-pink-500",
    description:
      "You have knowledge worth sharing. FlipMyEra turns your ideas, outlines, or rough drafts into beautifully designed, publish-ready ebooks. Powered by AI that understands structure, tone, and design — so you can focus on what you know best.",
    features: [
      "AI-assisted writing from outline to finished manuscript",
      "Professional layout and design templates",
      "Multi-format export (PDF, EPUB, MOBI, print-ready)",
      "Cover design generation",
      "Built-in editing, fact-checking, and style consistency",
    ],
    audience: "Thought leaders, coaches, consultants, educators, and anyone with expertise to share.",
  },
  {
    id: "trendpilot",
    name: "Trendpilot",
    tagline: "Real-Time Trend Intelligence",
    icon: "📈",
    gradient: "from-orange-500 to-red-500",
    description:
      "The internet generates more signals than any human can process. Trendpilot aggregates, filters, and ranks emerging trends across social media, news, search data, and industry sources — giving you the edge to act before the crowd.",
    features: [
      "Multi-source trend aggregation (social, news, search, forums)",
      "AI-powered signal vs. noise filtering",
      "Customizable dashboards by industry and topic",
      "Early detection alerts for emerging trends",
      "Historical trend analysis and pattern recognition",
    ],
    audience: "Marketers, investors, content creators, product teams, and strategists who need to stay ahead.",
  },
  {
    id: "narrativereactor",
    name: "NarrativeReactor",
    tagline: "AI Content Engine at Scale",
    icon: "⚡",
    gradient: "from-green-500 to-teal-500",
    description:
      "Content creation is the bottleneck of every marketing team. NarrativeReactor transforms raw data, research, and brand guidelines into compelling, on-brand content at scale — from long-form reports to social media posts.",
    features: [
      "Data-to-narrative transformation engine",
      "Brand voice calibration and consistency",
      "Multi-format output (articles, reports, social, email)",
      "Automated content calendar generation",
      "Performance analytics and content optimization",
    ],
    audience: "Marketing teams, agencies, media companies, and brands that need consistent, high-quality content at volume.",
  },
];

export default function ProductsPage() {
  return (
    <>
      {/* Hero */}
      <section className="gradient-hero pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-[#F0595A] font-semibold text-sm uppercase tracking-wider mb-4">
              Product Suite
            </p>
            <h1 className="text-4xl sm:text-5xl font-black text-white mb-6">
              Four Products.{" "}
              <span className="text-[#F0595A]">One Mission.</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Every ForwardLane product is built to solve a specific, real-world
              problem using AI that actually works. No vaporware. No demos that
              don&apos;t ship.
            </p>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {products.map((p, i) => (
            <div
              key={p.id}
              id={p.id}
              className={`grid md:grid-cols-2 gap-12 items-start ${
                i % 2 === 1 ? "md:direction-rtl" : ""
              }`}
            >
              <div className={i % 2 === 1 ? "md:order-2" : ""}>
                <div className="text-5xl mb-4">{p.icon}</div>
                <h2 className="text-3xl font-black text-[#1a1a2e] mb-2">
                  {p.name}
                </h2>
                <p className="text-[#F0595A] font-semibold mb-6">
                  {p.tagline}
                </p>
                <p className="text-gray-600 leading-relaxed text-lg mb-6">
                  {p.description}
                </p>
                <p className="text-sm text-gray-500">
                  <strong>Built for:</strong> {p.audience}
                </p>
              </div>
              <div className={`bg-gray-50 rounded-2xl p-8 border border-gray-100 ${i % 2 === 1 ? "md:order-1" : ""}`}>
                <h3 className="font-bold text-[#1a1a2e] mb-4">
                  Key Capabilities
                </h3>
                <ul className="space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <span className="text-[#F0595A] mt-1 flex-shrink-0">✓</span>
                      <span className="text-gray-700">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-cta py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-black text-white mb-4">
            Interested in Any of Our Products?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Whether you want early access, a demo, or a partnership
            conversation — we&apos;d love to hear from you.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-[#F0595A] px-8 py-3 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
