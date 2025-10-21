# Arena - Web App Comparison Tool - Project Documentation

## Overview

Arena is a sophisticated web application designed for comparing different versions of web applications side-by-side. Users can interact with both versions in iframes, vote on which is better, and provide detailed feedback that is submitted to Azure Functions for analysis.

## Key Features

### 1. Side-by-Side Comparison
- Two iframes displayed side-by-side for direct comparison
- Responsive layout (stacks vertically on mobile devices)
- Sandboxed iframes for security
- Configurable minimum height for consistent viewing

### 2. Prompt Display
- Shows the original prompt that was used to generate both app versions
- Helps users understand the context and requirements
- Styled in a prominent card at the top of each comparison

### 3. Interactive Voting System
- Four voting options:
  - **Left is Better**: For when the left version is superior
  - **Right is Better**: For when the right version is superior
  - **Both are Good**: For when both versions meet requirements well
  - **Both are Bad**: For when neither version meets requirements
- Visual feedback with selected state styling
- Disabled state during submission

### 4. Explanation Collection
- Text area appears after vote selection
- Prompts users to explain their reasoning
- Required before submission
- Validates input before allowing submission

### 5. Azure Integration
- Submits results to Azure Functions endpoint
- Includes full context: IDs, URLs, prompt, choice, explanation, timestamp
- Loading states during submission
- Success/error feedback messages

### 6. Dynamic Data Management
- Comparison sets loaded from JSON file
- Can be updated after production build
- No rebuild required for data changes
- Multiple comparisons support with navigation

### 7. Navigation
- Previous/Next buttons to move between comparisons
- Progress indicator showing current comparison number
- Automatic progression after successful submission
- Completion message when all comparisons are done

## Technical Architecture

### Frontend Stack

#### React 18
- Functional components with hooks
- State management with `useState`
- Side effects with `useEffect`
- Type-safe props with TypeScript

#### TypeScript
- Strict type checking
- Interface definitions for all data structures
- Type-safe API calls
- Enhanced IDE support and autocomplete

#### Vite
- Lightning-fast development server
- Hot Module Replacement (HMR)
- Optimized production builds
- ES modules support
- Environment variable support

#### TailwindCSS v3
- Utility-first CSS framework
- Custom color palette (primary blues)
- Responsive design utilities
- Custom component classes
- Consistent spacing and typography

### Component Architecture

```
App.tsx (Root Component)
├── State Management
│   ├── comparisons: Comparison[]
│   ├── currentIndex: number
│   ├── isSubmitting: boolean
│   ├── isLoading: boolean
│   ├── error: string | null
│   └── successMessage: string | null
│
├── Header
│   ├── Title & Description
│   └── Navigation Controls
│
├── Messages
│   ├── Success Message
│   └── Error Message
│
├── ComparisonView Component
│   ├── Prompt Display
│   ├── Side-by-Side Iframes
│   ├── Voting Buttons
│   └── Explanation Form
│
└── Footer
```

### Data Flow

1. **App Initialization**
   ```
   App.tsx → useEffect → loadComparisons() → fetch('/comparisons.json')
   → setComparisons() → render first comparison
   ```

2. **User Interaction**
   ```
   User votes → setSelectedChoice() → showExplanation = true
   → User types explanation → User clicks Submit
   → handleSubmit() → submitComparisonResult()
   → Azure Function → Success/Error feedback
   → Auto-navigate to next comparison
   ```

3. **Navigation**
   ```
   User clicks Previous/Next → setCurrentIndex()
   → render new comparison → reset form state
   ```

### Type System

```typescript
// Core types
interface Comparison {
  id: string;
  prompt: string;
  leftApp: AppInfo;
  rightApp: AppInfo;
}

interface AppInfo {
  name: string;
  url: string;
}

type VoteChoice = 'left' | 'right' | 'both-good' | 'both-bad' | null;

interface ComparisonResult {
  comparisonId: string;
  prompt: string;
  leftAppName: string;
  leftAppUrl: string;
  rightAppName: string;
  rightAppUrl: string;
  choice: VoteChoice;
  explanation: string;
  timestamp: string;
}
```

### API Integration

#### Loading Comparisons
```typescript
GET /comparisons.json
Response: {
  comparisons: Comparison[]
}
```

#### Submitting Results
```typescript
POST {VITE_AZURE_FUNCTION_URL}
Headers: {
  'Content-Type': 'application/json'
}
Body: ComparisonResult
Response: {
  success: boolean;
  message: string;
  id: string;
  timestamp: string;
}
```

## Styling Architecture

### TailwindCSS Configuration

```javascript
// Custom color palette
colors: {
  primary: {
    50: '#f0f9ff',   // Lightest blue
    100: '#e0f2fe',
    200: '#bae6fd',
    300: '#7dd3fc',
    400: '#38bdf8',
    500: '#0ea5e9',  // Base primary
    600: '#0284c7',  // Button default
    700: '#0369a1',  // Button hover
    800: '#075985',
    900: '#0c4a6e',  // Darkest blue
  }
}
```

### Custom Component Classes

```css
.btn-primary
  - Primary action buttons
  - Blue background, white text
  - Hover effects and disabled states

.btn-secondary
  - Secondary action buttons
  - White background, gray border
  - Hover effects

.btn-vote
  - Voting buttons
  - White background, changes on selection
  - Primary border when selected

.iframe-container
  - Container for iframes
  - Shadow, rounded corners, border
  - Responsive sizing
```

### Responsive Design

- Mobile-first approach
- Breakpoints:
  - `sm`: 640px
  - `md`: 768px
  - `lg`: 1024px (side-by-side layout kicks in)
  - `xl`: 1280px
  - `2xl`: 1536px

## State Management Strategy

### Local State (useState)
- Component-specific state
- Form inputs (votes, explanation)
- UI state (loading, errors, success messages)

### Data Loading
- Async data fetching with error handling
- Loading states for better UX
- Retry mechanisms for failed requests

### Form State
- Controlled components
- Validation before submission
- Reset after successful submission

## Performance Optimizations

### Build Optimizations
- Code splitting (Vite automatic)
- Tree shaking for unused code
- Minification and compression
- CSS purging (TailwindCSS)

### Runtime Optimizations
- Lazy loading for iframes
- Debounced inputs (if needed)
- Efficient re-renders
- Memoization where appropriate

## Security Considerations

### Content Security Policy
- Defined in `staticwebapp.config.json`
- Allows HTTPS connections
- Restricts inline scripts (with necessary exceptions)
- Allows iframe embedding from HTTPS sources

### Iframe Security
- `sandbox` attribute for isolation
- Allows: scripts, same-origin, forms, popups
- Prevents: top navigation, downloads (unless specified)

### API Security
- CORS configured on Azure Function
- Input validation on backend
- HTTPS-only communication
- No sensitive data in client

## Error Handling

### Loading Errors
- Failed to load comparisons.json
- Network errors
- Invalid JSON format
- Empty comparison list

### Submission Errors
- Network failures
- Azure Function errors
- Validation errors
- Timeout errors

### User Feedback
- Loading spinners
- Success messages (green)
- Error messages (red)
- Retry options

## Accessibility Features

### Keyboard Navigation
- All interactive elements are focusable
- Logical tab order
- Enter key for submission

### ARIA Labels
- Descriptive button labels
- Status messages announced
- Form labels properly associated

### Visual Design
- High contrast colors
- Clear focus indicators
- Readable font sizes
- Adequate spacing

## Testing Checklist

### Functional Testing
- ✅ Page loads without errors
- ✅ Comparisons load from JSON
- ✅ Iframes render (if URLs are valid)
- ✅ Vote buttons toggle selection
- ✅ Explanation textarea appears after vote
- ✅ Submit button disabled until explanation entered
- ✅ Submission shows loading state
- ✅ Success message appears after submission
- ✅ Navigation between comparisons works
- ✅ Previous/Next buttons have correct disabled states
- ✅ Progress counter updates correctly

### Build Testing
- ✅ `npm install` completes without errors
- ✅ `npm run build` completes without errors
- ✅ `npm run preview` serves built files correctly
- ✅ Production build size is reasonable
- ✅ All assets are properly bundled

### Browser Testing
- Chrome/Edge (Chromium)
- Firefox
- Safari
- Mobile browsers

### Responsive Testing
- Mobile (320px - 767px)
- Tablet (768px - 1023px)
- Desktop (1024px+)

## Environment Variables

### Development (.env.local)
```
VITE_AZURE_FUNCTION_URL=http://localhost:7071/api/submitComparison
```

### Production (Azure Portal)
```
VITE_AZURE_FUNCTION_URL=https://your-function-app.azurewebsites.net/api/submitComparison
```

## Deployment Strategy

### CI/CD Pipeline
1. Push to main branch
2. GitHub Actions triggered
3. Install dependencies (`npm install`)
4. Build application (`npm run build`)
5. Deploy to Azure Static Web Apps
6. Azure provisions resources
7. Application goes live

### Rollback Strategy
- Previous deployments available in Azure Portal
- Can rollback to any previous version
- GitHub allows reverting commits

### Blue-Green Deployment
- Pull requests create staging environments
- Test in staging before merging
- Automatic cleanup of staging environments

## Monitoring and Analytics

### Azure Static Web Apps
- Request metrics
- Error rates
- Geographic distribution
- Bandwidth usage

### Azure Functions
- Execution count
- Average duration
- Error rate
- Resource consumption

### Application Insights (Optional)
- User behavior tracking
- Performance monitoring
- Custom events
- Error tracking

## Future Enhancements

### Potential Features
1. **User Authentication**
   - Azure AD integration
   - Role-based access (admin, evaluator)
   - User-specific result tracking

2. **Results Dashboard**
   - Admin view of all submissions
   - Analytics and visualizations
   - Export capabilities

3. **Advanced Comparison**
   - More than 2 apps side-by-side
   - Video playback in comparisons
   - Screenshot comparisons

4. **Enhanced Feedback**
   - Rating scales (1-5)
   - Category-specific feedback
   - File uploads (screenshots)

5. **Collaboration**
   - Multiple evaluators per comparison
   - Comments and discussions
   - Consensus building tools

6. **AI Integration**
   - Automatic similarity detection
   - Sentiment analysis of feedback
   - Suggestion generation

## Maintenance Guide

### Updating Comparison Data
1. Edit `public/comparisons.json`
2. Validate JSON syntax
3. Commit and push to repository
4. GitHub Actions will automatically deploy

### Updating Dependencies
```bash
npm outdated
npm update
npm audit fix
npm run build  # Verify no breaking changes
```

### Adding New Features
1. Create feature branch
2. Implement changes
3. Test locally
4. Create pull request
5. Review and merge
6. Deploy automatically via GitHub Actions

## Support and Resources

### Documentation
- This file (PROJECT_DOCUMENTATION.md)
- README.md for quick start
- DEPLOYMENT.md for deployment guide
- Code comments for implementation details

### External Resources
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Guide](https://vitejs.dev/guide/)
- [TailwindCSS Docs](https://tailwindcss.com/docs)
- [Azure Static Web Apps Docs](https://docs.microsoft.com/azure/static-web-apps/)

## License

MIT License - Feel free to use, modify, and distribute as needed.

---

**Built with ❤️ using React, TypeScript, Vite, and TailwindCSS**
