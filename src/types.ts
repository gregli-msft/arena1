export interface AppInfo {
  name: string;
  url: string;
}

export interface ComparisonSet {
  id: string;
  prompt: string;
  apps: AppInfo[];  // Array of apps (2 or more)
}

export interface ComparisonsData {
  comparisons: ComparisonSet[];
}

// Represents a specific comparison instance with 2 randomly selected apps
export interface Comparison {
  id: string;
  prompt: string;
  leftApp: AppInfo;
  rightApp: AppInfo;
  allApps: AppInfo[];  // All apps in the original set for context
}

export type VoteChoice = 'left' | 'right' | 'both-good' | 'both-bad' | null;

export interface ComparisonResult {
  comparisonId: string;
  prompt: string;
  leftAppName: string;
  leftAppUrl: string;
  rightAppName: string;
  rightAppUrl: string;
  allAppsInSet: AppInfo[];  // Include all apps for full context
  choice: VoteChoice;
  explanation: string;
  timestamp: string;
}
