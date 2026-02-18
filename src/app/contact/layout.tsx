import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with ForwardLane. Inquire about Second-Opinion, FlipMyEra, Trendpilot, NarrativeReactor, or partnership opportunities.",
  openGraph: {
    title: "Contact ForwardLane",
    description: "Reach out for demos, partnerships, or general inquiries.",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
