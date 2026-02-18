import Link from "next/link";

const products = [
  {
    id: "second-opinion",
    name: "Second-Opinion",
    tagline: "AI-Powered Medical Decision Support",
    description:
      "Empowering patients and clinicians with AI that synthesizes medical literature, clinical guidelines, and patient history to deliver evidence-based second opinions in seconds.",
    color: "from-blue-600 to-cyan-500",
    icon: "🏥",
  },
  {
    id: "flipmyera",
    name: "FlipMyEra",
    tagline: "Transform Ideas into Professional Ebooks",
    description:
      "AI-powered ebook creation platform that turns your expertise into beautifully designed, publish-ready books. From outline to finished product in hours, not months.",
    color: "from-purple-600 to-pink-500",
    icon: "📚",
  },
  {
    id: "trendpilot",
    name: "Trendpilot",
    tagline: "Real-Time Trend Aggregation & Intelligence",
    description:
      "Stay ahead of the curve. Trendpilot monitors thousands of signals across social media, news, and industry data to surface emerging trends before they peak.",
    color: "from-orange-500 to-red-500",
    icon: "📈",
  },
  {
    id: "narrativereactor",
    name: "NarrativeReactor",
    tagline: "AI Content Engine at Scale",
    description:
      "Transform data and insights into compelling narratives. NarrativeReactor generates high-quality, brand-aligned content across formats — from reports to social posts.",
    color: "from-green-500 to-teal-500",
    icon: "⚡",
  },
];

const socialProof = [
  { name: "Harvard", description: "Innovation Lab" },
  { name: "World Economic Forum", description: "Technology Pioneer" },
  { name: "Techstars", description: "Portfolio Company" },
  { name: "AI Hot 100", description: "Industry Recognition" },
];

const stats = [
  { value: "150%", label: "Revenue Growth" },
  { value: "10x", label: "Productivity Gain" },
  { value: "4", label: "AI Products" },
  { value: "650%", label: "Faster Insights" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="gradient-hero min-h-screen flex items-center pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            <p className="text-[#F0595A] font-semibold text-sm uppercase tracking-wider mb-4">
              AI-Powered Decision Intelligence
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
              We Build AI Products That{" "}
              <span className="text-[#F0595A]">Transform Industries</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              From healthcare to publishing, trend intelligence to content
              creation — ForwardLane ships AI products that solve real problems
              for real people.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/products"
                className="bg-[#F0595A] text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-[#d94445] transition-colors"
              >
                Explore Products
              </Link>
              <Link
                href="/about"
                className="border border-white/30 text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-white/10 transition-colors"
              >
                Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-4xl md:text-5xl font-black text-[#F0595A]">
                  {s.value}
                </div>
                <div className="text-gray-600 mt-2 font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-black text-[#1a1a2e] mb-4">
              Our <span className="text-[#F0595A]">Product Suite</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Four AI-powered products, each solving a different problem, all
              built with the same commitment to real-world impact.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {products.map((p) => (
              <div
                key={p.id}
                className="bg-white rounded-2xl p-8 card-hover shadow-sm border border-gray-100"
              >
                <div className="text-4xl mb-4">{p.icon}</div>
                <h3 className="text-2xl font-bold text-[#1a1a2e] mb-1">
                  {p.name}
                </h3>
                <p className="text-[#F0595A] font-medium text-sm mb-4">
                  {p.tagline}
                </p>
                <p className="text-gray-600 leading-relaxed">
                  {p.description}
                </p>
                <Link
                  href={`/products#${p.id}`}
                  className="inline-block mt-6 text-[#F0595A] font-semibold hover:underline"
                >
                  Learn more →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-black text-[#1a1a2e] mb-4">
              Recognized by <span className="text-[#F0595A]">the Best</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Trusted by world-class institutions and recognized across the AI industry.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {socialProof.map((s) => (
              <div
                key={s.name}
                className="text-center p-6 rounded-xl bg-gray-50 border border-gray-100"
              >
                <div className="text-xl font-bold text-[#1a1a2e]">
                  {s.name}
                </div>
                <div className="text-sm text-gray-500 mt-1">
                  {s.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Nathan */}
      <section className="py-20 bg-[#1a1a2e] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-black mb-6">
              Built by <span className="text-[#F0595A]">Nathan Krishnan</span>
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-4">
              Nathan is a serial entrepreneur and AI pioneer who has spent over
              a decade at the intersection of artificial intelligence and
              industry transformation. Recognized by the World Economic Forum,
              featured at Harvard, and backed by Techstars, he builds products
              that don&apos;t just demo well — they ship and scale.
            </p>
            <p className="text-gray-400 leading-relaxed mb-8">
              ForwardLane started as an enterprise AI platform for financial
              services, serving some of the world&apos;s largest asset managers. Today,
              it&apos;s evolving into a multi-product AI company tackling healthcare,
              publishing, and media.
            </p>
            <Link
              href="/about"
              className="inline-block border border-white/30 text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              Read the Full Story
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-cta py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            Ready to See What AI Can Do?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Whether you&apos;re a patient seeking answers, an author with a story, or
            a team chasing trends — we have a product for you.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-[#F0595A] px-8 py-3 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
