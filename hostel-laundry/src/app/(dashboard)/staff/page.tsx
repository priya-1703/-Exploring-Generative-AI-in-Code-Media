'use client';
import { useEffect, useState } from 'react';

export default function StaffDashboard() {
  const [orders, setOrders] = useState<any[]>([]);
  useEffect(() => {
    fetch('/api/orders?status=RECEIVED').then(r => r.json()).then(setOrders);
  }, []);
  return (
    <main className="mx-auto max-w-5xl p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Incoming Orders</h1>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {orders.map(o => (
          <div key={o.id} className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">{o.student.name} ({o.student.registrationNo})</p>
                <p className="text-sm text-gray-600">Total Count: {o.totalCount} | AI: {o.aiEstimatedCount ?? '—'}</p>
              </div>
              <button className="btn" onClick={async () => {
                await fetch(`/api/orders/${o.id}`, { method: 'PATCH', body: JSON.stringify({ status: 'WASHING' })});
                setOrders(prev => prev.filter(x => x.id !== o.id));
              }}>Accept</button>
            </div>
          </div>
        ))}
        {orders.length === 0 && <p className="text-gray-600">No pending orders.</p>}
      </div>
    </main>
  );
}
