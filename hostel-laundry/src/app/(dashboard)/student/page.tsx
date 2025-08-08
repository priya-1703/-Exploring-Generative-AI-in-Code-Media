import Link from 'next/link';

export default function StudentDashboard() {
  return (
    <main className="mx-auto max-w-3xl p-6 space-y-6">
      <div className="card">
        <h1 className="text-2xl font-semibold">Your Laundry Orders</h1>
        <p className="text-gray-600">Create new order and track status. Limit: 4 per month.</p>
        <div className="mt-4 flex gap-3">
          <Link className="btn" href="/api/orders/new-qr" prefetch={false}>Get QR to Start</Link>
          <Link className="btn" href="/(dashboard)/student/orders">View Orders</Link>
        </div>
      </div>
    </main>
  );
}
