import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book a Session — Raj & Shilpa Mehta",
  description: "Book a yoga, meditation, or jyotisha session with Raj or Shilpa Mehta. Choose your date, time, and payment method.",
};

export default function BookLayout({ children }: { children: React.ReactNode }) {
  return children;
}
