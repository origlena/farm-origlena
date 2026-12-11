export type OriModuleId =
  | 'oriscan'
  | 'orisky'
  | 'origrow'
  | 'oriflow'
  | 'oricare'
  | 'orimandi'
  | 'oriconnect'
  | 'oriserve'
  | 'ori-intelligence';

export type EcosystemLayer =
  | 'interface'
  | 'field-sensing'
  | 'advisory'
  | 'intelligence';

export type AudienceRole =
  | 'farmers'
  | 'mitra'
  | 'institutions'
  | 'government';

export interface OriModuleMeta {
  id: OriModuleId;
  /** Canonical product name — invariant across languages */
  name: string;
  layer: EcosystemLayer;
  featured: boolean;
  audiences: AudienceRole[];
  /** Future service integration boundaries prepared in architecture */
  plannedIntegrations: readonly string[];
  /** Connected module IDs within the unified Ori ecosystem */
  connectedTo: readonly OriModuleId[];
}

export const ORI_MODULES: readonly OriModuleMeta[] = [
  {
    id: 'oriscan',
    name: 'OriScan',
    layer: 'field-sensing',
    featured: true,
    audiences: ['farmers', 'mitra', 'institutions'],
    plannedIntegrations: ['Supabase Storage & Field Records', 'FastAPI Soil Pipeline', 'Field Testing Hardware Adapter'],
    connectedTo: ['ori-intelligence', 'origrow', 'oriserve'],
  },
  {
    id: 'orisky',
    name: 'OriSky',
    layer: 'field-sensing',
    featured: true,
    audiences: ['farmers', 'mitra', 'institutions', 'government'],
    plannedIntegrations: ['External Meteorological API Proxy', 'FastAPI Climate Ingestion'],
    connectedTo: ['ori-intelligence', 'oriflow', 'origrow'],
  },
  {
    id: 'origrow',
    name: 'OriGrow',
    layer: 'advisory',
    featured: true,
    audiences: ['farmers', 'mitra'],
    plannedIntegrations: ['FastAPI Agronomic Rule Service', 'Supabase Crop Calendar Store'],
    connectedTo: ['oriscan', 'orisky', 'ori-intelligence', 'oriconnect'],
  },
  {
    id: 'oriflow',
    name: 'OriFlow',
    layer: 'advisory',
    featured: false,
    audiences: ['farmers', 'mitra', 'institutions'],
    plannedIntegrations: ['OriSky Forecast Feed', 'Water Scheduling Service'],
    connectedTo: ['orisky', 'oriscan', 'ori-intelligence', 'oriconnect'],
  },
  {
    id: 'oricare',
    name: 'OriCare',
    layer: 'advisory',
    featured: true,
    audiences: ['farmers', 'mitra', 'institutions'],
    plannedIntegrations: ['FastAPI Triage Intake', 'Verified Agronomist Review Queue'],
    connectedTo: ['ori-intelligence', 'oriconnect', 'oriserve'],
  },
  {
    id: 'orimandi',
    name: 'OriMandi',
    layer: 'advisory',
    featured: false,
    audiences: ['farmers', 'institutions', 'government'],
    plannedIntegrations: ['Regional Market Feed Adapter', 'Supabase Price History Store'],
    connectedTo: ['ori-intelligence', 'oriconnect', 'oriserve'],
  },
  {
    id: 'oriconnect',
    name: 'OriConnect',
    layer: 'interface',
    featured: true,
    audiences: ['farmers'],
    plannedIntegrations: ['Supabase Auth (OTP / Assisted Onboarding)', 'Multilingual Advisory Delivery'],
    connectedTo: ['origrow', 'oriflow', 'oricare', 'orimandi', 'orisky', 'ori-intelligence'],
  },
  {
    id: 'oriserve',
    name: 'OriServe',
    layer: 'interface',
    featured: true,
    audiences: ['mitra', 'institutions', 'government'],
    plannedIntegrations: ['Role-Based Access Control', 'Offline-Ready Field Intake Sync'],
    connectedTo: ['oriscan', 'oricare', 'orimandi', 'ori-intelligence'],
  },
  {
    id: 'ori-intelligence',
    name: 'Ori Intelligence',
    layer: 'intelligence',
    featured: true,
    audiences: ['farmers', 'mitra', 'institutions', 'government'],
    plannedIntegrations: ['Python FastAPI Orchestrator', 'Grounded Agronomic AI Service (Future Phase)'],
    connectedTo: ['oriscan', 'orisky', 'origrow', 'oriflow', 'oricare', 'orimandi', 'oriconnect', 'oriserve'],
  },
] as const;

export function getModuleById(id: OriModuleId): OriModuleMeta | undefined {
  return ORI_MODULES.find((module) => module.id === id);
}

export function getModulesByLayer(layer: EcosystemLayer | 'all'): readonly OriModuleMeta[] {
  if (layer === 'all') return ORI_MODULES;
  return ORI_MODULES.filter((module) => module.layer === layer);
}

export function getModulesByAudience(role: AudienceRole): readonly OriModuleMeta[] {
  return ORI_MODULES.filter((module) => module.audiences.includes(role));
}

export function getFeaturedModules(): readonly OriModuleMeta[] {
  return ORI_MODULES.filter((module) => module.featured);
}
