import React from 'react';
import { PublicShell } from '@/components/layout/PublicShell';
import { SolutionsView } from '@/components/pages/SolutionsView';

export default function SolutionsPage() {
  return (
    <PublicShell>
      <SolutionsView />
    </PublicShell>
  );
}
