'use client';

import { useState, useEffect } from 'react';
import AuthForm from '@/components/AuthForm';
import CompetitionsList from '@/components/CompetitionsList';
import { auth, clearToken } from '@/lib/api';

interface User {
  id: string;
  email: string;
  username: string;
  avatarUrl?: string;
}

export default function Home() {
  const [user, setUser] = useState<User | null>(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    auth
      .me()
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setChecking(false));
  }, []);

  function handleLogout() {
    clearToken();
    setUser(null);
  }

  if (checking) {
    return (
      <main className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </main>
    );
  }

  if (user) {
    return <Dashboard user={user} onLogout={handleLogout} />;
  }

  return (
    <main className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center px-4">
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-white tracking-tight">
          Pick<span className="text-emerald-400">League</span>
        </h1>
        <p className="mt-2 text-zinc-400 text-sm">
          Predict match results. Compete with friends. Win the league.
        </p>
      </div>

      <AuthForm onSuccess={setUser} />
    </main>
  );
}

function Dashboard({ user, onLogout }: { user: User; onLogout: () => void }) {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <nav className="border-b border-zinc-800 px-6 py-4 flex items-center justify-between">
        <span className="text-lg font-bold">
          Pick<span className="text-emerald-400">League</span>
        </span>
        <div className="flex items-center gap-4">
          {user.avatarUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={user.avatarUrl} alt={user.username} className="w-8 h-8 rounded-full" />
          )}
          <span className="text-sm text-zinc-300">@{user.username}</span>
          <button
            onClick={onLogout}
            className="text-xs text-zinc-500 hover:text-white transition-colors"
          >
            Sign out
          </button>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-semibold">Welcome, {user.username}! 👋</h2>
          <p className="text-zinc-400 mt-1 text-sm">
            Matches, predictions, and leagues are coming soon.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          {[
            { label: 'Upcoming matches', value: '—', icon: '⚽' },
            { label: 'Your predictions', value: '—', icon: '🎯' },
            { label: 'Your leagues', value: '—', icon: '🏆' },
          ].map((card) => (
            <div
              key={card.label}
              className="rounded-xl border border-zinc-800 bg-zinc-900 p-6 text-left"
            >
              <div className="text-2xl mb-3">{card.icon}</div>
              <div className="text-2xl font-bold">{card.value}</div>
              <div className="text-sm text-zinc-500 mt-1">{card.label}</div>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
          <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-4">
            Available competitions
          </h3>
          <CompetitionsList />
        </div>
      </div>
    </main>
  );
}
