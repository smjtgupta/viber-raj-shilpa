"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSearchParams } from "next/navigation";
import { contactSchema, type ContactInput } from "@/lib/validations";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export function ContactForm() {
  const searchParams = useSearchParams();
  const defaultSubject = searchParams.get("subject") || "";
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { subject: defaultSubject },
  });

  const onSubmit = async (data: ContactInput) => {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.ok) setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-[600px] mx-auto px-5 py-20 text-center">
        <h1 className="text-3xl font-serif font-medium mb-4">Thank you</h1>
        <p className="text-lg text-muted font-sans">
          Your message has been sent. We&rsquo;ll get back to you soon.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-[600px] mx-auto px-5 py-16">
      <p className="text-xs font-sans tracking-widest uppercase text-accent mb-4">Contact</p>
      <h1 className="text-[clamp(36px,5vw,60px)] leading-tight font-serif font-medium mb-4">
        Get in touch
      </h1>
      <p className="text-lg text-muted font-sans mb-8">
        For general inquiries, workshop invitations, or to schedule a private session —
        fill out the form below and we&rsquo;ll respond promptly.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div>
          <label htmlFor="name" className="block text-sm font-sans font-medium mb-1.5">Name</label>
          <Input id="name" {...register("name")} />
          {errors.name && <p className="text-sm text-red-600 mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-sans font-medium mb-1.5">Email</label>
          <Input id="email" type="email" {...register("email")} />
          {errors.email && <p className="text-sm text-red-600 mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-sans font-medium mb-1.5">Phone (optional)</label>
          <Input id="phone" {...register("phone")} />
        </div>

        <div>
          <label htmlFor="subject" className="block text-sm font-sans font-medium mb-1.5">Subject</label>
          <Input id="subject" {...register("subject")} />
          {errors.subject && <p className="text-sm text-red-600 mt-1">{errors.subject.message}</p>}
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-sans font-medium mb-1.5">Message</label>
          <Textarea id="message" {...register("message")} />
          {errors.message && <p className="text-sm text-red-600 mt-1">{errors.message.message}</p>}
        </div>

        <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Sending..." : "Send Message"}
        </Button>
      </form>
    </div>
  );
}
