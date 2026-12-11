'use client';

import React from 'react';
import {
  CloudSun,
  Cpu,
  Droplets,
  HeartPulse,
  Layers,
  Microscope,
  Smartphone,
  Sprout,
  Store,
  type LucideProps,
} from 'lucide-react';
import type { OriModuleId } from '@/lib/ecosystem/modules';

const ICON_MAP: Record<OriModuleId, React.ComponentType<LucideProps>> = {
  oriscan: Microscope,
  orisky: CloudSun,
  origrow: Sprout,
  oriflow: Droplets,
  oricare: HeartPulse,
  orimandi: Store,
  oriconnect: Smartphone,
  oriserve: Layers,
  'ori-intelligence': Cpu,
};

interface ModuleIconProps extends LucideProps {
  moduleId: OriModuleId;
}

export function ModuleIcon({ moduleId, ...props }: ModuleIconProps) {
  const Icon = ICON_MAP[moduleId];
  return <Icon aria-hidden="true" {...props} />;
}
