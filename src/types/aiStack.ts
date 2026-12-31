export type FilterKey =
  | 'all'
  | 'top-picks'
  | 'free-oss'
  | 'creative-media'
  | 'dev-automation';

export type ViewMode = 'grid' | 'table';

export type CategoryGroup = 'core' | 'creative-media' | 'dev-automation' | 'knowledge';

export type CategoryIconName =
  | 'message-square'
  | 'book-open'
  | 'code-2'
  | 'sparkles'
  | 'image'
  | 'video'
  | 'mic'
  | 'pen-tool'
  | 'layout'
  | 'workflow'
  | 'bot'
  | 'file-audio'
  | 'layers'
  | 'cpu';

export type AccentColorKey =
  | 'blue'
  | 'indigo'
  | 'violet'
  | 'fuchsia'
  | 'pink'
  | 'rose'
  | 'amber'
  | 'orange'
  | 'emerald'
  | 'teal'
  | 'cyan'
  | 'sky'
  | 'lime'
  | 'slate';

export interface StudyFlowStep {
  stage: string;
  title: string;
  detail: string;
}

export interface CategoryStudyFlow {
  purpose: string;
  howItWorks: string;
  steps: [StudyFlowStep, StudyFlowStep, StudyFlowStep, StudyFlowStep];
}

export interface ToolItem {
  id: string;
  name: string;
  shortName?: string;
  url?: string;
  isTopPick: boolean;
  topPickTag?: string;
  isFreeOrOpenSource: boolean;
  tierLabel: 'Free' | 'Open-Source' | 'Freemium' | 'Bundled' | 'Paid' | 'Internal';
  role: string;
  pricingHosting: string;
  pros: string[];
  cons: string[];
  useCases: string[];
  pipelineStep?: number;
}

export interface CategoryNote {
  label: string;
  text: string;
}

export interface CategoryItem {
  id: string;
  number: number;
  title: string;
  summary: string;
  icon: CategoryIconName;
  accent: AccentColorKey;
  groups: CategoryGroup[];
  tools: ToolItem[];
  productionVerdict: string;
  workflowAdvice: string;
  studyFlow: CategoryStudyFlow;
  extraNotes?: CategoryNote[];
  isPipeline?: boolean;
}

export interface DecisionScenario {
  id: string;
  label: string;
  question: string;
  categoryId: string;
  recommendedToolName: string;
  recommendedToolId?: string;
  recommendedToolUrl?: string;
  alternativeTool?: string;
  pricingNote: string;
  reason: string;
  tip: string;
}

export interface StackEntry {
  toolId: string;
  toolName: string;
  url?: string;
  categoryId: string;
  categoryTitle: string;
  categoryNumber: number;
  isTopPick: boolean;
  tierLabel: string;
  pricingHosting: string;
}
