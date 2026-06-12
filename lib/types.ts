// ViralForge AI - Core Type Definitions (Production Grade)

export type Platform = 'x' | 'instagram' | 'facebook';

export interface UserInputs {
  xHandle: string;
  igHandle: string;
  fbHandle: string;
  niche: string;
  keywords: string; // comma separated or free text
  targetAudience: string;
  postingFrequency: 'daily' | '3x-week' | '5x-week' | '2x-week';
  viralityGoal: 'maximum-reach' | 'high-engagement' | 'shares-authority' | 'conversion';
  profiles?: string[]; // additional profile names if multi
}

export interface OriginalViralPost {
  id: string;
  platform: Platform;
  handle: string;
  content: string;
  metrics: {
    likes: number;
    comments: number;
    shares: number;
    views?: number;
    engagementRate: number; // percent e.g. 8.4
  };
  postedAt: string; // human relative or iso
  viralityScore: number; // 0-100
}

export interface ForgedContent {
  id: string;
  type: 'text-post' | 'reel-script' | 'video-concept' | 'story' | 'post-reel';
  platform: Platform;
  hook: string;
  fullCaption: string; // or script / concept description
  imagePrompt: string; // Premium prompt ready for Grok Imagine or any model
  hashtags: string[];
  bestTime: string; // "Tue 7:42 PM — peak for your audience"
  bestTimeReason: string;
  viralityScore: number;
  predictedReach: string; // "48K–92K"
  enhancements: string[]; // applied GOD MODE upgrades
  cta: string;
  abVariant?: string; // optional A/B note
}

export interface PlatformAnalysis {
  platform: Platform;
  avgEngagementOriginal: number;
  topPatterns: string[];
  psychologyTriggers: string[];
  algorithmSignals: string[];
  risksToAvoid: string[];
  opportunities: string[];
}

export interface ForgeAnalysis {
  overallViralityPotential: number; // 91
  nicheDominanceScore: number;
  summary: string; // Grok first-principles paragraph
  platformBreakdown: PlatformAnalysis[];
  keySuccessFactors: string[];
  recommendedStrategy: string;
}

export interface ForgeResult {
  id: string;
  createdAt: string;
  inputs: UserInputs;
  analysis: ForgeAnalysis;
  originals: OriginalViralPost[];
  forged: {
    x: ForgedContent[];
    instagram: ForgedContent[];
    facebook: ForgedContent[];
  };
  stats: {
    totalPieces: number;
    avgForgedScore: number;
    uplift: number; // % better than originals
  };
}

export interface HistoryItem {
  id: string;
  createdAt: string;
  niche: string;
  totalPieces: number;
  avgScore: number;
  uplift: number;
  result: ForgeResult; // full snapshot for reload
}

export type AppView = 
  | 'landing' 
  | 'forging' 
  | 'results' 
  | 'history' 
  | 'analytics' 
  | 'profiles' 
  | 'settings';

export interface AppState {
  currentView: AppView;
  currentResult: ForgeResult | null;
  history: HistoryItem[];
  user: {
    name: string;
    avatar: string;
    isPremium: boolean;
    dailyForgesUsed: number;
    dailyLimit: number;
  };
  profiles: Array<{
    id: string;
    name: string;
    defaultInputs: Partial<UserInputs>;
  }>;
  activeProfileId: string | null;
  lastForgedAt?: string;
}
