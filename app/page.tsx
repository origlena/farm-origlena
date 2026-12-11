import React from 'react';
import { PublicShell } from '@/components/layout/PublicShell';
import { HeroSection } from '@/components/home/HeroSection';
import { ProblemSection } from '@/components/home/ProblemSection';
import { ApproachSection } from '@/components/home/ApproachSection';
import { EcosystemOverview } from '@/components/home/EcosystemOverview';
import { HowItWorksSection } from '@/components/home/HowItWorksSection';
import { PilotImpactSection } from '@/components/home/PilotImpactSection';
import { VisionClosingSection } from '@/components/home/VisionClosingSection';

export default function HomePage() {
  return (
    <PublicShell>
      <HeroSection />
      <ProblemSection />
      <ApproachSection />
      <EcosystemOverview />
      <HowItWorksSection />
      <PilotImpactSection />
      <VisionClosingSection />
    </PublicShell>
  );
}
