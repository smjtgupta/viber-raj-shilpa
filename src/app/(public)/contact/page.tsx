import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "./form";

export const metadata: Metadata = {
  title: "Contact — Raj & Shilpa Mehta",
  description: "Get in touch with Raj and Shilpa Mehta for inquiries, workshop invitations, or to learn more about their teachings.",
};

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="max-w-[600px] mx-auto px-5 py-20 text-center text-muted">Loading...</div>}>
      <ContactForm />
    </Suspense>
  );
}
