import { Suspense } from "react";
import { ContactForm } from "./form";

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="max-w-[600px] mx-auto px-5 py-20 text-center text-muted">Loading...</div>}>
      <ContactForm />
    </Suspense>
  );
}
