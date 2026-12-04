import { Suspense } from 'react';
import CallbackInner from './CallbackInner';
import Spinner from '@/components/Spinner';

export default function AuthCallbackPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-zinc-950 flex items-center justify-center">
          <Spinner />
        </main>
      }
    >
      <CallbackInner />
    </Suspense>
  );
}
