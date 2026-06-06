import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Meditation — Raj & Shilpa Mehta",
  description: "The foundation of the work — meditation-first guidance for clarity, steadiness, and inner peace. Learn from Raj and Shilpa.",
};

export default function MeditationPage() {
  return (
    <div className="max-w-[760px] mx-auto px-5 py-16">
      <p className="text-xs font-sans tracking-widest uppercase text-accent mb-4">Meditation</p>
      <h1 className="text-[clamp(36px,5vw,60px)] leading-tight font-serif font-medium mb-4">
        The foundation of the work
      </h1>
      <p className="text-lg text-muted font-sans mb-6">
        Meditation is not a technique you add to your schedule. It is the ground from which
        clarity, steadiness, and right action arise naturally. Raj and Shilpa teach meditation
        in the tradition of Gurudev Sri Sri Ravi Shankar — rooted in breath, awareness, and
        the lived experience of practice.
      </p>

      <h2 className="text-2xl font-serif font-medium mb-4">Ways to begin</h2>
      <ul className="space-y-4 mb-8 font-sans text-muted">
        <li className="flex gap-3">
          <span className="text-accent shrink-0">→</span>
          <span><strong className="text-ink">Free guided meditation</strong> — Join a live online session. No experience needed. Every other Saturday.</span>
        </li>
        <li className="flex gap-3">
          <span className="text-accent shrink-0">→</span>
          <span><strong className="text-ink">Private meditation guidance</strong> — One-on-one sessions covering foundational practice, dealing with obstacles, and deepening your sit.</span>
        </li>
        <li className="flex gap-3">
          <span className="text-accent shrink-0">→</span>
          <span><strong className="text-ink">Advanced practice</strong> — For experienced meditators: mantra, nyasa, meditation on chakras, and retreat preparation.</span>
        </li>
      </ul>

      <Link
        href="/contact?subject=meditation"
        className="inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-sans font-medium bg-accent text-white hover:bg-accent-dark border border-accent transition-colors"
      >
        Join a Free Meditation
      </Link>
    </div>
  );
}
