import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function AdminPage() {
  const session = await auth();
  if (session?.user) redirect("/admin/dashboard");

  return (
    <div className="max-w-[400px] mx-auto px-5 py-20 text-center">
      <h1 className="text-3xl font-serif font-medium mb-4">Admin Login</h1>
      <p className="text-lg text-muted font-sans mb-8">
        Sign in with your email to manage bookings and inquiries.
      </p>
      <Link
        href="/api/auth/signin"
        className="inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-sans font-medium bg-accent text-white hover:bg-accent-dark border border-accent transition-colors"
      >
        Sign in with Email
      </Link>
    </div>
  );
}
