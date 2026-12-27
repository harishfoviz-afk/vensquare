export type ProjectStatus = 'Live' | 'WIP' | 'Prototype';
export type ProjectVisibility = 'featured' | 'lab' | 'hidden';
export type ProjectComplexity = 'Low' | 'Medium' | 'High';
export type SourceType = 'local-folder' | 'local-and-live' | 'live-url';

export type ShowcaseTab =
  | 'All Featured'
  | 'Corporate & 3D WebGL'
  | 'Business ERPs & Dashboards'
  | 'PWAs & Operations'
  | 'R&D Labs';

export interface CaseStudy {
  challenge: string;
  solution: string;
  outcome: string;
}

export interface VisualAssets {
  ready: boolean;
  count: number;
  highlights: string[];
}

export interface PortfolioProject {
  id: string;
  folderName: string | null;
  sourceType: SourceType;
  liveUrl?: string;
  name: string;
  category: string;
  tagline: string;
  businessValue: string;
  techStack: string[];
  keyFeatures: string[];
  complexity: ProjectComplexity;
  status: ProjectStatus;
  deploymentNote: string;
  visualAssets: VisualAssets;
  featured: boolean;
  showcaseRecommended: boolean;
  isArchiveOrTemplate: boolean;
  relatedFolder?: string;
  visibility: ProjectVisibility;
  isFlagship: boolean;
  showcaseTab: string;
  previewImage: string | null;
  imageFit: 'cover' | 'contain';
  needsScreenshotOrDocs: boolean;
  caseStudy: CaseStudy;
}

export interface CoreDeliveryItem {
  title: string;
  description: string;
  proof: string[];
}

export interface EnterpriseExtensionItem {
  title: string;
  description: string;
  partnerScope: string;
}

export interface PortfolioDataset {
  schemaVersion: string;
  generatedAt: string;
  updatedAt?: string;
  portfolioTitle: string;
  summaryStats: Record<string, unknown>;
  serviceScopeMatrix: {
    coreStrengths: Array<{ title: string; description: string; provenBy: string[] }>;
    adjacentCapabilities: Array<{ title: string; description: string }>;
    outOfScopePartnerNeeded: Array<{ title: string; description: string }>;
  };
  curatedScope: {
    coreDelivery: CoreDeliveryItem[];
    enterpriseExtensions: EnterpriseExtensionItem[];
  };
  projects: PortfolioProject[];
}

export interface ProjectOverride {
  visibility?: ProjectVisibility;
  status?: ProjectStatus;
  isFlagship?: boolean;
  needsScreenshotOrDocs?: boolean;
}
