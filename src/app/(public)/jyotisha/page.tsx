import type { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Jyotisha — Raj & Shilpa Mehta",
  description: "A serious Vedic discipline — Vedic astrology (Jyotisha) consultations with Raj Mehta for insight into dharma and life direction.",
};

export default function JyotishaPage() {
  return (
    <div className="max-w-[760px] mx-auto px-5 py-16">
      <p className="text-xs font-sans tracking-widest uppercase text-accent mb-4">Jyotisha</p>
      <h1 className="text-[clamp(36px,5vw,60px)] leading-tight font-serif font-medium mb-4">
        A serious Vedic discipline
      </h1>
      <p className="text-lg text-muted font-sans mb-8">
        Jyotisha is the science of light and time — a Vedic framework for understanding dharma, timing,
        temperament, karma, and life direction. Raj&rsquo;s approach is shaped by the tradition of
        Pt. Sanjay Rath and grounded in practical guidance, not fortune-telling.
        A Jyotisha consultation includes a full chart reading, key life themes, and practical
        recommendations aligned with your current circumstances.
      </p>

      <div className="grid sm:grid-cols-2 gap-4 mb-10">
        <Card>
          <h3 className="text-xl font-serif font-medium mb-2">Full Consultation</h3>
          <p className="font-sans text-muted text-sm mb-4">
            In-depth chart analysis. Covers dharma, relationships, career, spiritual direction.
            90 minutes.
          </p>
          <p className="font-sans text-accent-dark font-bold">$150</p>
        </Card>
        <Card>
          <h3 className="text-xl font-serif font-medium mb-2">Focused Reading</h3>
          <p className="font-sans text-muted text-sm mb-4">
            Targeted guidance on one area: timing, a specific question, or planetary period. 45 minutes.
          </p>
          <p className="font-sans text-accent-dark font-bold">$85</p>
        </Card>
      </div>

      <Link
        href="/contact?subject=jyotisha"
        className="inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-sans font-medium bg-accent text-white hover:bg-accent-dark border border-accent transition-colors"
      >
        Inquire About a Reading
      </Link>
    </div>
  );
}
