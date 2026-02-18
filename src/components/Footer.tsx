import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#1a1a2e] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link href="/" className="text-2xl font-black">
              Forward<span className="text-[#F0595A]">Lane</span>
            </Link>
            <p className="mt-4 text-gray-400 max-w-md">
              Building AI products that transform industries. From medical
              decision support to trend intelligence, we ship products that
              matter.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Products</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/products#second-opinion" className="hover:text-white transition-colors">Second-Opinion</Link></li>
              <li><Link href="/products#flipmyera" className="hover:text-white transition-colors">FlipMyEra</Link></li>
              <li><Link href="/products#trendpilot" className="hover:text-white transition-colors">Trendpilot</Link></li>
              <li><Link href="/products#narrativereactor" className="hover:text-white transition-colors">NarrativeReactor</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} ForwardLane. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
