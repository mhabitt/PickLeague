'use client';

import { useEffect, useState } from 'react';
import { competitions, Competition } from '@/lib/api';
import Spinner from '@/components/Spinner';
import ErrorMessage from '@/components/ErrorMessage';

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
        <Spinner />
      </div>
    );
  }

  if (error) {
    return <ErrorMessage message={error} />;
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
