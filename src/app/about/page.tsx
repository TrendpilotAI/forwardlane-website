import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about ForwardLane, founded by Nathan Krishnan — AI pioneer recognized by Harvard, WEF, Techstars, and the AI Hot 100.",
  openGraph: {
    title: "About ForwardLane",
    description:
      "The story behind ForwardLane and founder Nathan Krishnan.",
  },
};

const timeline = [
  {
    year: "2016",
    title: "ForwardLane Founded",
    description:
      "Nathan Krishnan launches ForwardLane to bring AI-driven decision intelligence to financial services.",
  },
  {
    year: "2017",
    title: "Techstars Accelerator",
    description:
      "Selected for the prestigious Techstars program, validating the vision of AI-powered financial insights.",
  },
  {
    year: "2018",
    title: "Harvard Innovation Lab",
    description:
      "Recognized by Harvard for pioneering work in applying AI to wealth management.",
  },
  {
    year: "2019",
    title: "World Economic Forum",
    description:
      "Named a Technology Pioneer by the World Economic Forum in Davos.",
  },
  {
    year: "2020",
    title: "AI Hot 100",
    description:
      "Recognized among the top 100 AI companies globally for impact and innovation.",
  },
  {
    year: "2023",
    title: "Enterprise Scale",
    description:
      "Platform deployed across major asset managers and wealth management firms worldwide.",
  },
  {
    year: "2024-25",
    title: "Multi-Product Expansion",
    description:
      "Launching Second-Opinion, FlipMyEra, Trendpilot, and NarrativeReactor — expanding AI impact across healthcare, publishing, and media.",
  },
];

const clients = [
  "Global Asset Managers",
  "Wealth Management Firms",
  "Insurance Companies",
  "Healthcare Organizations",
  "Publishing Platforms",
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="gradient-hero pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-[#F0595A] font-semibold text-sm uppercase tracking-wider mb-4">
              Our Story
            </p>
            <h1 className="text-4xl sm:text-5xl font-black text-white mb-6">
              From Fintech Pioneer to{" "}
              <span className="text-[#F0595A]">Multi-Product AI Company</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              ForwardLane was born from a simple belief: AI should solve real
              problems for real people — not just generate hype.
            </p>
          </div>
        </div>
      </section>

      {/* Nathan */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-black text-[#1a1a2e] mb-6">
                Meet <span className="text-[#F0595A]">Nathan Krishnan</span>
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Nathan is a serial entrepreneur and AI technologist with over
                  a decade of experience building products at the intersection
                  of artificial intelligence and industry transformation.
                </p>
                <p>
                  Before founding ForwardLane, Nathan worked across quantitative
                  finance, data science, and enterprise software. He saw
                  firsthand how financial professionals drowned in data but
                  starved for insights — and built ForwardLane to fix it.
                </p>
                <p>
                  His work has been recognized by the World Economic Forum
                  (Technology Pioneer), Harvard Innovation Lab, Techstars, and
                  he was named to the AI Hot 100 list of the most influential
                  people in artificial intelligence.
                </p>
                <p>
                  Today, Nathan is expanding ForwardLane&apos;s mission beyond
                  financial services, launching AI products in healthcare
                  (Second-Opinion), publishing (FlipMyEra), trend intelligence
                  (Trendpilot), and automated content (NarrativeReactor).
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-[#1a1a2e] to-[#0f3460] rounded-2xl p-12 text-white">
              <h3 className="text-xl font-bold mb-6">Recognition & Awards</h3>
              <ul className="space-y-4">
                {[
                  "🌍 World Economic Forum — Technology Pioneer",
                  "🎓 Harvard Innovation Lab — Featured Company",
                  "🚀 Techstars — Portfolio Company",
                  "🏆 AI Hot 100 — Industry Recognition",
                  "🤝 Microsoft — IP Co-sell Ready Partner",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-gray-300">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black text-center text-[#1a1a2e] mb-16">
            Our <span className="text-[#F0595A]">Journey</span>
          </h2>
          <div className="max-w-3xl mx-auto space-y-8">
            {timeline.map((t) => (
              <div key={t.year} className="flex gap-6">
                <div className="flex-shrink-0 w-20 text-right">
                  <span className="text-[#F0595A] font-black text-lg">
                    {t.year}
                  </span>
                </div>
                <div className="flex-shrink-0 w-px bg-[#F0595A]/30 relative">
                  <div className="absolute top-1 -left-1.5 w-3 h-3 rounded-full bg-[#F0595A]" />
                </div>
                <div className="pb-8">
                  <h3 className="font-bold text-[#1a1a2e] text-lg">
                    {t.title}
                  </h3>
                  <p className="text-gray-600 mt-1">{t.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-black text-[#1a1a2e] mb-4">
            Trusted Across <span className="text-[#F0595A]">Industries</span>
          </h2>
          <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
            From Fortune 500 financial institutions to cutting-edge healthcare
            startups, ForwardLane technology powers decision-making at scale.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {clients.map((c) => (
              <span
                key={c}
                className="px-6 py-3 bg-gray-50 rounded-full text-gray-700 font-medium border border-gray-200"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-cta py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-black text-white mb-4">
            Want to Work With Us?
          </h2>
          <p className="text-white/80 text-lg mb-8">
            We&apos;re always looking for partners, collaborators, and people who
            believe AI should be useful.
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
