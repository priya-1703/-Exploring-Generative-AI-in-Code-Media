import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="mx-auto max-w-3xl p-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold">Hostel Laundry</h1>
        <p className="text-gray-600">Fast drop-off, AI-assisted counting, and realtime updates.</p>
      </header>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="card">
          <h2 className="mb-2 text-xl font-semibold">Students</h2>
          <p className="mb-4 text-gray-600">Login to create and track laundry orders. Scan QR at counter.</p>
          <Link className="btn" href="/(auth)/login">Login</Link>
        </div>
        <div className="card">
          <h2 className="mb-2 text-xl font-semibold">Staff</h2>
          <p className="mb-4 text-gray-600">Open staff dashboard to accept, count, and update status.</p>
          <Link className="btn" href="/(dashboard)/staff">Staff Dashboard</Link>
        </div>
      </div>
    </main>
  );
}
