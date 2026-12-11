import type { OriModuleId } from '@/lib/ecosystem/modules';

/**
 * Architectural Service Contracts — Sprint 1 Foundation
 *
 * These interfaces define the clean boundary between the Farm Origlena UI
 * and future backend services (Supabase Auth/Postgres, Python FastAPI
 * orchestration, external meteorological APIs, and grounded AI services).
 *
 * No live network calls or fabricated data are executed in Sprint 1.
 */

export type ServiceIntegrationStatus = 'planned' | 'contract-defined' | 'disconnected';

export interface ServiceEndpointDescriptor {
  id: string;
  provider: 'Supabase' | 'Python FastAPI' | 'Weather API Adapter' | 'Ori Intelligence Service';
  moduleIds: readonly OriModuleId[];
  status: ServiceIntegrationStatus;
  contractNote: string;
}

export interface PlotSummaryContract {
  plotId: string;
  village: string;
  block: string;
  district: string;
  state: string;
  /** Null until OriScan hardware or lab upload is connected */
  lastSoilSampleDate: string | null;
}

export interface FarmerProfileContract {
  farmerId: string | null;
  isAuthenticated: false;
  pilotRegion: {
    block: string;
    district: string;
    state: string;
  };
  assignedMitraId: string | null;
  preferredLanguage: 'en' | 'bn' | 'hi';
}

export const SPRINT_ONE_SERVICE_CONTRACTS: readonly ServiceEndpointDescriptor[] = [
  {
    id: 'supabase-core',
    provider: 'Supabase',
    moduleIds: ['oriconnect', 'oriserve', 'oriscan', 'origrow'],
    status: 'contract-defined',
    contractNote: 'Auth, farmer plot registry, Origlena Mitra field logs, and row-level security schemas.',
  },
  {
    id: 'fastapi-orchestrator',
    provider: 'Python FastAPI',
    moduleIds: ['oriscan', 'origrow', 'oriflow', 'oricare', 'orimandi'],
    status: 'contract-defined',
    contractNote: 'Domain data ingestion, validation pipelines, and structured advisory workflows.',
  },
  {
    id: 'weather-adapter',
    provider: 'Weather API Adapter',
    moduleIds: ['orisky', 'oriflow'],
    status: 'planned',
    contractNote: 'External meteorological feed proxy scoped to Dakshin Dinajpur coordinates.',
  },
  {
    id: 'ori-intelligence-engine',
    provider: 'Ori Intelligence Service',
    moduleIds: ['ori-intelligence', 'origrow', 'oricare'],
    status: 'planned',
    contractNote: 'Future grounded agricultural recommendation engine combining verified field inputs.',
  },
] as const;

export const PLACEHOLDER_PILOT_PROFILE: FarmerProfileContract = {
  farmerId: null,
  isAuthenticated: false,
  pilotRegion: {
    block: 'Harirampur',
    district: 'Dakshin Dinajpur',
    state: 'West Bengal',
  },
  assignedMitraId: null,
  preferredLanguage: 'en',
};
