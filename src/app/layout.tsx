import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "Raj & Shilpa Mehta — Meditation, Yoga & Vedic Wisdom",
  description:
    "Meditation-first guidance for clarity, steadiness, dharma, and right action — rooted in Guru, daily practice, Vedic study, Jyotisha, yoga, and lived experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
