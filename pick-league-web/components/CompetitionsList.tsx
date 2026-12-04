'use client';

import { useEffect, useState } from 'react';
import { competitions, Competition } from '@/lib/api';

const FLAG: Record<string, string> = {
  England: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
  Spain:   '🇪🇸',
  Italy:   '🇮🇹',
  France:  '🇫🇷',
  Germany: '🇩🇪',
};

export default function CompetitionsList() {
  const [list, setList] = useState<Competition[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    competitions
      .list()
      .then(setList)
      .catch(() => setError('Could not load competitions.'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-8">
        <div className="w-5 h-5 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error) {
    return <p className="text-red-400 text-sm text-center py-4">{error}</p>;
  }

  return (
    <ul className="divide-y divide-zinc-800">
      {list.map((c) => (
        <li key={c.id} className="flex items-center gap-3 py-3">
          <span className="text-2xl">{FLAG[c.country ?? ''] ?? '🏆'}</span>
          <div>
            <p className="text-sm font-medium text-white">{c.name}</p>
            <p className="text-xs text-zinc-500">{c.country} · {c.season}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
