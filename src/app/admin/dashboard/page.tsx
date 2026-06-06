import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { store } from "@/lib/store";

export default async function AdminDashboardPage() {
  const session = await auth();
  if (!session?.user) redirect("/admin");

  const bookings = store.bookings.findMany({ orderBy: { createdAt: "desc" } });
  const contacts = store.contactSubmissions.findMany({
    orderBy: { createdAt: "desc" },
    take: 10,
  });

  return (
    <div className="max-w-[1000px] mx-auto px-5 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-serif font-medium">Admin Dashboard</h1>
        <p className="text-sm font-sans text-muted">{session.user.email}</p>
      </div>

      <section className="mb-10">
        <h2 className="text-xl font-serif font-medium mb-4">
          Bookings ({bookings.length})
        </h2>
        {isSandbox() && (
          <p className="text-sm font-sans text-blue-700 bg-blue-50 border border-blue-200 rounded-xl px-4 py-2 mb-4">
            🧪 Sandbox mode — data stored in <code className="bg-blue-100 px-1 rounded">data/store.json</code>
          </p>
        )}
        <div className="overflow-x-auto">
          <table className="w-full text-sm font-sans">
            <thead>
              <tr className="border-b border-line text-left text-muted">
                <th className="pb-2 pr-4">Name</th>
                <th className="pb-2 pr-4">Service</th>
                <th className="pb-2 pr-4">Date</th>
                <th className="pb-2 pr-4">Amount</th>
                <th className="pb-2 pr-4">Payment</th>
                <th className="pb-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id} className="border-b border-line/60">
                  <td className="py-3 pr-4">
                    {b.name}
                    <br />
                    <span className="text-muted text-xs">{b.email}</span>
                  </td>
                  <td className="py-3 pr-4 capitalize">{b.serviceType}</td>
                  <td className="py-3 pr-4">
                    {new Date(b.dateTime).toLocaleDateString()}
                  </td>
                  <td className="py-3 pr-4">${(b.amount / 100).toFixed(2)}</td>
                  <td className="py-3 pr-4 capitalize">
                    {b.paymentMethod || "\u2014"}
                  </td>
                  <td className="py-3">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        b.status === "paid"
                          ? "bg-green-100 text-green-800"
                          : b.status === "awaiting-verification"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {b.status}
                    </span>
                  </td>
                </tr>
              ))}
              {bookings.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-muted">
                    No bookings yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-serif font-medium mb-4">
          Recent Contact Submissions
        </h2>
        <div className="space-y-3">
          {contacts.map((c) => (
            <div
              key={c.id}
              className="bg-card border border-line rounded-xl p-4"
            >
              <div className="flex justify-between mb-1">
                <span className="font-medium">{c.name}</span>
                <span className="text-xs text-muted">
                  {new Date(c.createdAt).toLocaleDateString()}
                </span>
              </div>
              <p className="text-xs text-muted mb-1">
                {c.email} {c.phone && `\u00b7 ${c.phone}`}
              </p>
              <p className="text-sm">
                <strong>{c.subject}</strong>
              </p>
              <p className="text-sm text-muted">{c.message}</p>
            </div>
          ))}
          {contacts.length === 0 && (
            <p className="text-muted text-sm">No submissions yet.</p>
          )}
        </div>
      </section>
    </div>
  );
}

function isSandbox() {
  return process.env.NEXT_PUBLIC_SANDBOX_MODE === "true";
}
