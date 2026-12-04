'use client';

import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { saveToken } from '@/lib/api';
import Spinner from '@/components/Spinner';

export default function CallbackInner() {
  const router = useRouter();
  const params = useSearchParams();

  useEffect(() => {
    const token = params.get('token');
    if (token) {
      saveToken(token);
      router.replace('/');
    } else {
      router.replace('/?error=oauth_failed');
    }
  }, [params, router]);

  return (
    <main className="min-h-screen bg-zinc-950 flex items-center justify-center">
      <Spinner />
    </main>
  );
}
