import { ComparisonSet, Comparison, AppInfo } from '../types';

/**
 * Randomly selects 2 apps from the array and randomizes their left/right position
 * @param comparisonSet - The comparison set with multiple apps
 * @returns A Comparison object with randomly selected and positioned apps
 */
export function createRandomComparison(comparisonSet: ComparisonSet): Comparison {
  const { id, prompt, apps } = comparisonSet;

  // Validate we have at least 2 apps
  if (apps.length < 2) {
    throw new Error(`Comparison set "${id}" must have at least 2 apps, but only has ${apps.length}`);
  }

  // Randomly select 2 different apps
  const selectedApps = selectTwoRandomApps(apps);

  // Randomly decide which goes on left vs right
  const [leftApp, rightApp] = Math.random() < 0.5 
    ? [selectedApps[0], selectedApps[1]] 
    : [selectedApps[1], selectedApps[0]];

  return {
    id,
    prompt,
    leftApp,
    rightApp,
    allApps: apps,
  };
}

/**
 * Selects 2 random apps from an array without replacement
 * @param apps - Array of apps to select from
 * @returns Array of 2 randomly selected apps
 */
function selectTwoRandomApps(apps: AppInfo[]): [AppInfo, AppInfo] {
  // Create a copy to avoid modifying the original array
  const shuffled = [...apps];
  
  // Fisher-Yates shuffle for first 2 elements
  for (let i = 0; i < 2; i++) {
    const randomIndex = i + Math.floor(Math.random() * (shuffled.length - i));
    [shuffled[i], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[i]];
  }

  return [shuffled[0], shuffled[1]];
}

/**
 * Creates random comparisons from all comparison sets
 * @param comparisonSets - Array of comparison sets
 * @returns Array of randomized comparisons
 */
export function createRandomComparisons(comparisonSets: ComparisonSet[]): Comparison[] {
  return comparisonSets.map(set => createRandomComparison(set));
}
