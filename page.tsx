'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLogin() {
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    const expected = process.env.NEXT_PUBLIC_ADMIN_PASSCODE || 'SightSeers2026!';
    if (passcode === expected) {
      if (typeof window !== 'undefined') {
        window.sessionStorage.setItem('ss_admin', 'true');
      }
      router.push('/admin/dashboard');
      return;
    }
    setError('Incorrect passcode.');
  }

  return (
    <main className="admin-page">
      <form className="admin-card" onSubmit={handleLogin}>
        <h1>Admin Login</h1>
        <p>Enter the Sight Seers admin passcode to manage content, images, bookings, sections, and settings.</p>
        <input
          className="admin-input"
          type="password"
          placeholder="Admin passcode"
          value={passcode}
          onChange={(e) => setPasscode(e.target.value)}
        />
        {error && <p style={{ color: '#b00020' }}>{error}</p>}
        <button className="admin-button" type="submit">Enter Admin</button>
      </form>
    </main>
  );
}
