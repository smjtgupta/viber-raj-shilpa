import type { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Yoga & Sadhana — Raj & Shilpa Mehta",
  description: "Daily embodied practice — yoga, breathwork, and sadhana rooted in tradition. Book a private or group session with Raj or Shilpa.",
};

export default function YogaPage() {
  return (
    <div className="max-w-[760px] mx-auto px-5 py-16">
      <p className="text-xs font-sans tracking-widest uppercase text-accent mb-4">Yoga &amp; Sadhana</p>
      <h1 className="text-[clamp(36px,5vw,60px)] leading-tight font-serif font-medium mb-4">
        Daily embodied practice
      </h1>
      <p className="text-lg text-muted font-sans mb-8">
        Shilpa brings warmth, discipline, and devotion into every session. Her 500-hour certified
        yoga teaching integrates breath, movement, and meditation so sadhana becomes part of life —
        not another item on a to-do list.
      </p>

      <div className="grid sm:grid-cols-2 gap-4 mb-10">
        <Card>
          <h3 className="text-xl font-serif font-medium mb-2">Private Yoga Sessions</h3>
          <p className="font-sans text-muted text-sm mb-4">
            One-on-one sessions tailored to your body, experience level, and goals. 60 minutes.
          </p>
          <p className="font-sans text-accent-dark font-bold">$75 / session</p>
        </Card>
        <Card>
          <h3 className="text-xl font-serif font-medium mb-2">Group Classes</h3>
          <p className="font-sans text-muted text-sm mb-4">
            Small group sessions (4–8 people) for shared practice and community. 60 minutes.
          </p>
          <p className="font-sans text-accent-dark font-bold">$25 / person</p>
        </Card>
      </div>

      <Link
        href="/book?type=yoga"
        className="inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-sans font-medium bg-accent text-white hover:bg-accent-dark border border-accent transition-colors"
      >
        Book a Yoga Session
      </Link>
    </div>
  );
}
