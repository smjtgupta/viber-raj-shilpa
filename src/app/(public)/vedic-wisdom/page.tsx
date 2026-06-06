import type { Metadata } from "next";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Vedic Wisdom — Raj & Shilpa Mehta",
  description: "Teachings for modern life — Vedic study, philosophy, and wisdom rooted in Guru parampara and daily practice.",
};

export default function VedicWisdomPage() {
  return (
    <div className="max-w-[760px] mx-auto px-5 py-16">
      <p className="text-xs font-sans tracking-widest uppercase text-accent mb-4">Vedic Wisdom</p>
      <h1 className="text-[clamp(36px,5vw,60px)] leading-tight font-serif font-medium mb-4">
        Teachings for modern life
      </h1>
      <p className="text-lg text-muted font-sans mb-8">
        Rooted in the Guru-shishya tradition, these teachings explore mantra, dharma, the nature
        of the mind, and the art of right action — offered in a way that speaks to the challenges
        and possibilities of contemporary life.
      </p>

      <div className="grid gap-4 mb-10">
        <Card>
          <h3 className="text-xl font-serif font-medium mb-2">Why meditation is the first remedy</h3>
          <p className="font-sans text-muted text-sm mb-3">
            A guided reflection on why stillness comes before strategy — and how daily practice
            transforms the way we meet life.
          </p>
          <span className="font-sans text-accent-dark text-sm font-bold">Featured teaching →</span>
        </Card>
        <Card>
          <h3 className="text-xl font-serif font-medium mb-2">Dharma and the art of right action</h3>
          <p className="font-sans text-muted text-sm mb-3">
            How Vedic wisdom helps us discern the right move when life is ambiguous.
          </p>
          <span className="font-sans text-accent-dark text-sm font-bold">Read essay →</span>
        </Card>
        <Card>
          <h3 className="text-xl font-serif font-medium mb-2">Mantra: Sound, attention, and transformation</h3>
          <p className="font-sans text-muted text-sm mb-3">
            An introduction to mantra practice — what it is, how it works, and why it matters.
          </p>
          <span className="font-sans text-accent-dark text-sm font-bold">Listen →</span>
        </Card>
      </div>
    </div>
  );
}
