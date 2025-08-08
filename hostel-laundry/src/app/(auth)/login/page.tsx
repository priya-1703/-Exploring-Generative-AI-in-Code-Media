'use client';
import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [registrationNo, setRegistrationNo] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await signIn('credentials', {
      redirect: false,
      registrationNo,
      password,
    });
    if (res?.ok) {
      router.push('/(dashboard)/student');
    } else {
      setError('Invalid credentials');
    }
  }

  return (
    <main className="mx-auto max-w-md p-6">
      <div className="card">
        <h1 className="mb-4 text-2xl font-semibold">Login</h1>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="mb-1 block text-sm font-medium">Registration Number</label>
            <input className="input" value={registrationNo} onChange={(e) => setRegistrationNo(e.target.value)} required />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Password</label>
            <input type="password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button className="btn w-full" type="submit">Sign in</button>
        </form>
      </div>
    </main>
  );
}
