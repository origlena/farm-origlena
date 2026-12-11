import React, { Suspense } from 'react';
import { PlatformShell } from '@/components/platform/PlatformShell';

export default function PlatformPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F7F5EC] text-sm text-[#526059]">
          Loading Farm Origlena Platform…
        </div>
      }
    >
      <PlatformShell />
    </Suspense>
  );
}
