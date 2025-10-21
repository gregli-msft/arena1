# Random Selection Feature

## Overview

Arena now supports **random selection and positioning** of apps from comparison sets. This feature eliminates bias and ensures fair, unbiased evaluations.

## How It Works

### 1. Multiple Apps Per Set

Instead of defining just two apps, you can now provide **2 or more apps** in each comparison set:

```json
{
  "comparisons": [
    {
      "id": "comp-1",
      "prompt": "Build a modern dashboard...",
      "apps": [
        { "name": "Version A", "url": "https://..." },
        { "name": "Version B", "url": "https://..." },
        { "name": "Version C", "url": "https://..." },
        { "name": "Version D", "url": "https://..." }
      ]
    }
  ]
}
```

### 2. Random Selection

When the app loads:
- **2 apps are randomly selected** from the available pool
- Selection is done without replacement (no duplicates)
- Uses Fisher-Yates shuffle algorithm for unbiased selection

### 3. Random Positioning

After selection:
- **Left vs right position is randomized**
- 50/50 chance for each app to appear on either side
- Eliminates position bias (tendency to prefer left or right)

### 4. Visual Indicator

When a comparison set has more than 2 apps, users see:
```
ℹ️ Random Selection: This comparison shows 2 of 4 apps, 
   randomly selected and positioned.
```

## Benefits

### Eliminates Bias
- **No position bias**: Can't favor "left" or "right" systematically
- **Fair sampling**: All apps have equal chance of being compared
- **Blind evaluation**: Users don't know which app should be "better"

### Scalability
- **Large pools**: Can have 10, 20, or more apps per prompt
- **Many combinations**: With 5 apps, there are 20 possible pairings
- **Fresh comparisons**: Each page load creates new pairings

### Better Data
- **Diverse feedback**: Different pairings reveal different insights
- **Statistical validity**: More comparisons = better conclusions
- **Context preservation**: All apps in set are sent to backend for analysis

## Implementation Details

### Random Selection Algorithm

```typescript
// Fisher-Yates shuffle for first 2 elements
function selectTwoRandomApps(apps: AppInfo[]): [AppInfo, AppInfo] {
  const shuffled = [...apps];
  
  for (let i = 0; i < 2; i++) {
    const randomIndex = i + Math.floor(Math.random() * (shuffled.length - i));
    [shuffled[i], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[i]];
  }

  return [shuffled[0], shuffled[1]];
}
```

### Random Positioning

```typescript
// 50/50 chance for left vs right
const [leftApp, rightApp] = Math.random() < 0.5 
  ? [selectedApps[0], selectedApps[1]] 
  : [selectedApps[1], selectedApps[0]];
```

### Data Sent to Backend

```typescript
{
  comparisonId: "comp-1",
  leftAppName: "Version B",
  leftAppUrl: "https://...",
  rightAppName: "Version D", 
  rightAppUrl: "https://...",
  allAppsInSet: [
    { name: "Version A", url: "https://..." },
    { name: "Version B", url: "https://..." },
    { name: "Version C", url: "https://..." },
    { name: "Version D", url: "https://..." }
  ],
  choice: "left",
  explanation: "...",
  timestamp: "2025-10-19T..."
}
```

The `allAppsInSet` field allows backend analysis to understand:
- How many apps were in the pool
- Which specific pairing was shown
- Statistical patterns across all comparisons

## Usage Examples

### Minimum: 2 Apps (Standard Comparison)
```json
{
  "id": "simple-comparison",
  "prompt": "Create a contact form...",
  "apps": [
    { "name": "Version A", "url": "https://a.com" },
    { "name": "Version B", "url": "https://b.com" }
  ]
}
```
Result: Always compares A vs B (position still randomized)

### Recommended: 3-5 Apps (Balanced)
```json
{
  "id": "balanced-comparison",
  "prompt": "Build a shopping cart...",
  "apps": [
    { "name": "GPT-4", "url": "https://gpt4.com" },
    { "name": "Claude", "url": "https://claude.com" },
    { "name": "Gemini", "url": "https://gemini.com" }
  ]
}
```
Result: Each load shows a different random pairing

### Advanced: 10+ Apps (Large Pool)
```json
{
  "id": "large-pool",
  "prompt": "Design a user profile page...",
  "apps": [
    { "name": "Model 1", "url": "..." },
    { "name": "Model 2", "url": "..." },
    // ... 8 more apps
  ]
}
```
Result: Massive variety, excellent for statistical analysis

## Best Practices

### 1. Consistent Pool Sizes
- Keep similar pool sizes across comparison sets
- Easier to compare results statistically

### 2. Meaningful Names
```json
// Good ✅
{ "name": "GPT-4 Turbo", "url": "..." }
{ "name": "Claude 3 Opus", "url": "..." }

// Avoid ❌
{ "name": "App 1", "url": "..." }
{ "name": "App 2", "url": "..." }
```

### 3. Validation
- Ensure all URLs are accessible
- Test each app individually before adding to pool
- Verify iframes can load (check X-Frame-Options)

### 4. Pool Management
- Start with 2-3 apps, expand gradually
- Remove poorly performing apps based on feedback
- Add new versions as they become available

## Refreshing Randomization

Users can refresh the page to get new random pairings:
- Each refresh = new selection from pool
- Each refresh = new left/right positioning
- Useful for evaluating the same prompt multiple times

## Migration from Old Format

### Old Format (Fixed Pairs)
```json
{
  "id": "comp-1",
  "prompt": "...",
  "leftApp": { "name": "A", "url": "..." },
  "rightApp": { "name": "B", "url": "..." }
}
```

### New Format (Random Selection)
```json
{
  "id": "comp-1",
  "prompt": "...",
  "apps": [
    { "name": "A", "url": "..." },
    { "name": "B", "url": "..." }
  ]
}
```

**Note**: With exactly 2 apps, behavior is similar to old format (just randomizes position).

## Statistical Advantages

With random selection:

### Combinatorial Coverage
- 3 apps → 3 possible pairings
- 4 apps → 6 possible pairings
- 5 apps → 10 possible pairings
- n apps → n(n-1)/2 pairings

### Balanced Comparisons
If each app is compared equally often, you get balanced data for ranking apps.

### Position Bias Elimination
Random positioning ensures no systematic left/right preference affects results.

## Troubleshooting

### "Must have at least 2 apps" Error
**Problem**: Comparison set has 0 or 1 app
**Solution**: Add at least 2 apps to the array

### Apps Seem to Repeat
**Behavior**: This is normal! With 3 apps, you have limited pairings
**Solution**: Add more apps to increase variety

### Want Fixed Comparisons
**Solution**: Use exactly 2 apps in the array
**Note**: Position will still be random

## Future Enhancements

Potential future features:
- Option to disable position randomization
- Weighted selection (prefer certain apps)
- Ensure all pairings are shown before repeating
- User history to avoid recent repeats
- Analytics on pairing frequencies

---

**This feature makes Arena evaluations more fair, scalable, and statistically robust!** 🎲
