"use client";

import { useState } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <section className="gradient-hero pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-[#F0595A] font-semibold text-sm uppercase tracking-wider mb-4">
              Contact
            </p>
            <h1 className="text-4xl sm:text-5xl font-black text-white mb-6">
              Let&apos;s <span className="text-[#F0595A]">Talk</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Have a question about our products? Want to explore a partnership?
              Just want to say hello? We&apos;d love to hear from you.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              {submitted ? (
                <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
                  <div className="text-4xl mb-4">✅</div>
                  <h3 className="text-2xl font-bold text-green-800 mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-green-700">
                    We&apos;ll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="space-y-6"
                >
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#F0595A] focus:border-transparent outline-none transition"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#F0595A] focus:border-transparent outline-none transition"
                      placeholder="you@example.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="product" className="block text-sm font-medium text-gray-700 mb-1">
                      Product Interest
                    </label>
                    <select
                      id="product"
                      name="product"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#F0595A] focus:border-transparent outline-none transition"
                    >
                      <option value="">Select a product (optional)</option>
                      <option value="second-opinion">Second-Opinion</option>
                      <option value="flipmyera">FlipMyEra</option>
                      <option value="trendpilot">Trendpilot</option>
                      <option value="narrativereactor">NarrativeReactor</option>
                      <option value="general">General Inquiry</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#F0595A] focus:border-transparent outline-none transition resize-none"
                      placeholder="Tell us what you're looking for..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-[#F0595A] text-white py-3 rounded-lg font-semibold text-lg hover:bg-[#d94445] transition-colors"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-[#1a1a2e] mb-4">
                  Get in Touch
                </h3>
                <div className="space-y-4 text-gray-600">
                  <div className="flex items-start gap-3">
                    <span className="text-[#F0595A]">📧</span>
                    <div>
                      <div className="font-medium">Email</div>
                      <a href="mailto:hello@forwardlane.com" className="text-[#F0595A] hover:underline">
                        hello@forwardlane.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-[#F0595A]">🌐</span>
                    <div>
                      <div className="font-medium">Website</div>
                      <span>forwardlane.com</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-[#F0595A]">📍</span>
                    <div>
                      <div className="font-medium">Location</div>
                      <span>New York, NY</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
                <h3 className="font-bold text-[#1a1a2e] mb-3">
                  Looking for a Demo?
                </h3>
                <p className="text-gray-600 mb-4">
                  If you&apos;re interested in seeing any of our products in action,
                  mention it in your message and we&apos;ll set up a personalized
                  walkthrough.
                </p>
                <h3 className="font-bold text-[#1a1a2e] mb-3">
                  Partnership Inquiries
                </h3>
                <p className="text-gray-600">
                  We&apos;re actively seeking partners in healthcare, publishing, and
                  media. If you see an opportunity to work together, let&apos;s
                  explore it.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
