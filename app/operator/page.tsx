import type { Metadata } from 'next';
import { OriServeShell } from '@/components/operator/OriServeShell';

export const metadata: Metadata = {
  title: 'OriServe — Origlena Mitra Operator Workspace | Farm Origlena',
  description:
    'Dedicated field operator workspace for farmer onboarding, field measurements, soil sampling records, report preparation, and follow-up management.',
};

export default function OperatorPage() {
  return <OriServeShell />;
}
